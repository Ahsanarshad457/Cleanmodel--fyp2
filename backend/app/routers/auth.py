import httpx
from fastapi import APIRouter, Depends, HTTPException, status, Request
from fastapi.responses import RedirectResponse
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import create_access_token, create_refresh_token, decode_token
from app.core.dependencies import get_current_user
from app.core.config import settings
from app.crud.user import (
    create_local_user,
    authenticate_user,
    get_user_by_email,
    get_or_create_oauth_user,
)
from app.models.user import AuthProvider
from app.schemas.auth import UserRegister, UserLogin, Token, TokenRefresh, UserOut, UserUpdate

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


# ─── Register ────────────────────────────────────────────────────────────────

@router.post("/register", response_model=UserOut, status_code=201)
def register(payload: UserRegister, db: Session = Depends(get_db)):
    if get_user_by_email(db, payload.email):
        raise HTTPException(status_code=400, detail="Email already registered")
    user = create_local_user(db, payload.full_name, payload.email, payload.password)
    return user


# ─── Login ───────────────────────────────────────────────────────────────────

@router.post("/login", response_model=Token)
def login(payload: UserLogin, db: Session = Depends(get_db)):
    user = authenticate_user(db, payload.email, payload.password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    if not user.is_active:
        raise HTTPException(status_code=403, detail="Account is deactivated")

    token_data = {"sub": str(user.id), "role": user.role}
    return Token(
        access_token=create_access_token(token_data),
        refresh_token=create_refresh_token(token_data),
    )


# ─── Refresh Token ────────────────────────────────────────────────────────────

@router.post("/refresh", response_model=Token)
def refresh_token(payload: TokenRefresh, db: Session = Depends(get_db)):
    data = decode_token(payload.refresh_token)
    if not data or data.get("type") != "refresh":
        raise HTTPException(status_code=401, detail="Invalid refresh token")
    from app.crud.user import get_user_by_id
    user = get_user_by_id(db, data["sub"])
    if not user or not user.is_active:
        raise HTTPException(status_code=401, detail="User not found")
    token_data = {"sub": str(user.id), "role": user.role}
    return Token(
        access_token=create_access_token(token_data),
        refresh_token=create_refresh_token(token_data),
    )


# ─── Me ──────────────────────────────────────────────────────────────────────

@router.get("/me", response_model=UserOut)
def get_me(current_user=Depends(get_current_user)):
    return current_user


@router.patch("/me", response_model=UserOut)
def update_me(payload: UserUpdate, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    if payload.full_name:
        current_user.full_name = payload.full_name
        db.commit()
        db.refresh(current_user)
    return current_user


# ═══════════════════════════════════════════════════════════════════════════════
# GOOGLE OAUTH2
# ═══════════════════════════════════════════════════════════════════════════════

GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token"
GOOGLE_USERINFO_URL = "https://www.googleapis.com/oauth2/v3/userinfo"


@router.get("/google/login")
def google_login():
    params = (
        f"?client_id={settings.GOOGLE_CLIENT_ID}"
        f"&redirect_uri={settings.FRONTEND_URL}/api/auth/google/callback"
        f"&response_type=code"
        f"&scope=openid email profile"
        f"&access_type=offline"
    )
    return RedirectResponse(GOOGLE_AUTH_URL + params)


@router.get("/google/callback")
async def google_callback(code: str, db: Session = Depends(get_db)):
    async with httpx.AsyncClient() as client:
        # Exchange code for tokens
        token_resp = await client.post(GOOGLE_TOKEN_URL, data={
            "code": code,
            "client_id": settings.GOOGLE_CLIENT_ID,
            "client_secret": settings.GOOGLE_CLIENT_SECRET,
            "redirect_uri": f"{settings.FRONTEND_URL}/api/auth/google/callback",
            "grant_type": "authorization_code",
        })
        if token_resp.status_code != 200:
            raise HTTPException(status_code=400, detail="Failed to exchange Google code")

        google_token = token_resp.json().get("access_token")

        # Get user info from Google
        userinfo_resp = await client.get(
            GOOGLE_USERINFO_URL,
            headers={"Authorization": f"Bearer {google_token}"}
        )
        if userinfo_resp.status_code != 200:
            raise HTTPException(status_code=400, detail="Failed to get Google user info")

        info = userinfo_resp.json()

    user = get_or_create_oauth_user(
        db,
        provider=AuthProvider.google,
        provider_id=info["sub"],
        email=info["email"],
        full_name=info.get("name", ""),
        avatar_url=info.get("picture"),
    )

    token_data = {"sub": str(user.id), "role": user.role}
    access_token = create_access_token(token_data)
    refresh_token_val = create_refresh_token(token_data)

    # Redirect to frontend with tokens in query params
    redirect_url = (
        f"{settings.FRONTEND_URL}/auth/callback"
        f"?access_token={access_token}"
        f"&refresh_token={refresh_token_val}"
        f"&role={user.role}"
    )
    return RedirectResponse(redirect_url)


# ═══════════════════════════════════════════════════════════════════════════════
# GITHUB OAUTH2
# ═══════════════════════════════════════════════════════════════════════════════

GITHUB_AUTH_URL = "https://github.com/login/oauth/authorize"
GITHUB_TOKEN_URL = "https://github.com/login/oauth/access_token"
GITHUB_USER_URL = "https://api.github.com/user"
GITHUB_EMAIL_URL = "https://api.github.com/user/emails"


@router.get("/github/login")
def github_login():
    params = (
        f"?client_id={settings.GITHUB_CLIENT_ID}"
        f"&redirect_uri={settings.FRONTEND_URL}/api/auth/github/callback"
        f"&scope=user:email"
    )
    return RedirectResponse(GITHUB_AUTH_URL + params)


@router.get("/github/callback")
async def github_callback(code: str, db: Session = Depends(get_db)):
    async with httpx.AsyncClient() as client:
        # Exchange code for token
        token_resp = await client.post(
            GITHUB_TOKEN_URL,
            data={
                "client_id": settings.GITHUB_CLIENT_ID,
                "client_secret": settings.GITHUB_CLIENT_SECRET,
                "code": code,
            },
            headers={"Accept": "application/json"},
        )
        if token_resp.status_code != 200:
            raise HTTPException(status_code=400, detail="Failed to exchange GitHub code")

        github_token = token_resp.json().get("access_token")
        headers = {"Authorization": f"Bearer {github_token}"}

        # Get basic user info
        user_resp = await client.get(GITHUB_USER_URL, headers=headers)
        if user_resp.status_code != 200:
            raise HTTPException(status_code=400, detail="Failed to get GitHub user info")
        github_user = user_resp.json()

        # GitHub may not expose email; fetch from emails endpoint
        email = github_user.get("email")
        if not email:
            emails_resp = await client.get(GITHUB_EMAIL_URL, headers=headers)
            if emails_resp.status_code == 200:
                for e in emails_resp.json():
                    if e.get("primary") and e.get("verified"):
                        email = e["email"]
                        break

    if not email:
        raise HTTPException(status_code=400, detail="Could not retrieve email from GitHub")

    user = get_or_create_oauth_user(
        db,
        provider=AuthProvider.github,
        provider_id=str(github_user["id"]),
        email=email,
        full_name=github_user.get("name") or github_user.get("login", ""),
        avatar_url=github_user.get("avatar_url"),
    )

    token_data = {"sub": str(user.id), "role": user.role}
    access_token = create_access_token(token_data)
    refresh_token_val = create_refresh_token(token_data)

    redirect_url = (
        f"{settings.FRONTEND_URL}/auth/callback"
        f"?access_token={access_token}"
        f"&refresh_token={refresh_token_val}"
        f"&role={user.role}"
    )
    return RedirectResponse(redirect_url)

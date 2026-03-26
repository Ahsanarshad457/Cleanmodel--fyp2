from datetime import datetime
from typing import Optional
from sqlalchemy.orm import Session
from app.models.user import User, UserRole, AuthProvider
from app.core.security import hash_password, verify_password
from app.core.config import settings


def _resolve_role(email: str) -> UserRole:
    """Return admin role if email is in the admin list, else user."""
    return UserRole.admin if email.lower() in settings.get_admin_emails() else UserRole.user


# ─── Get by email / provider_id ──────────────────────────────────────────────

def get_user_by_email(db: Session, email: str) -> Optional[User]:
    return db.query(User).filter(User.email == email.lower()).first()


def get_user_by_provider(db: Session, provider: AuthProvider, provider_id: str) -> Optional[User]:
    return db.query(User).filter(
        User.provider == provider,
        User.provider_id == provider_id
    ).first()


def get_user_by_id(db: Session, user_id) -> Optional[User]:
    return db.query(User).filter(User.id == user_id).first()


# ─── Create local user ───────────────────────────────────────────────────────

def create_local_user(db: Session, full_name: str, email: str, password: str) -> User:
    role = _resolve_role(email)
    user = User(
        full_name=full_name,
        email=email.lower(),
        hashed_password=hash_password(password),
        role=role,
        provider=AuthProvider.local,
        is_verified=True,   # For simplicity; add email verification flow later
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


# ─── Create / update OAuth user ──────────────────────────────────────────────

def get_or_create_oauth_user(
    db: Session,
    *,
    provider: AuthProvider,
    provider_id: str,
    email: str,
    full_name: str,
    avatar_url: Optional[str] = None,
) -> User:
    # First check by provider + provider_id (primary link)
    user = get_user_by_provider(db, provider, provider_id)
    if user:
        user.last_login = datetime.utcnow()
        db.commit()
        db.refresh(user)
        return user

    # Check if email is already registered (user signed up with email before)
    user = get_user_by_email(db, email)
    if user:
        # Link the OAuth provider to existing account
        user.provider_id = provider_id
        user.provider = provider
        user.avatar_url = avatar_url or user.avatar_url
        user.last_login = datetime.utcnow()
        db.commit()
        db.refresh(user)
        return user

    # Brand new OAuth user
    role = _resolve_role(email)
    user = User(
        full_name=full_name,
        email=email.lower(),
        provider=provider,
        provider_id=provider_id,
        avatar_url=avatar_url,
        role=role,
        is_verified=True,
        last_login=datetime.utcnow(),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


# ─── Authenticate local user ─────────────────────────────────────────────────

def authenticate_user(db: Session, email: str, password: str) -> Optional[User]:
    user = get_user_by_email(db, email)
    if not user:
        return None
    if not user.hashed_password:
        return None   # OAuth-only user trying to log in with password
    if not verify_password(password, user.hashed_password):
        return None
    user.last_login = datetime.utcnow()
    db.commit()
    db.refresh(user)
    return user

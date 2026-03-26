import api from './api';

// ── Persist / clear helpers ────────────────────────────────────────────
const storeSession = ({ access_token, user }) => {
    if (access_token) {
        localStorage.setItem('access_token', access_token);
    }
    if (user) {
        localStorage.setItem('user', JSON.stringify(user));
    }
};

export const clearSession = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
};

export const getStoredUser = () => {
    try {
        const raw = localStorage.getItem('user');
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
};

export const getStoredToken = () => localStorage.getItem('access_token');

// ── Fetch current user from backend ───────────────────────────────────
// GET /api/auth/me  (requires valid JWT)
export const fetchMe = async () => {
    const { data } = await api.get('/auth/me');
    localStorage.setItem('user', JSON.stringify(data));
    return data;
};

// ── Register ───────────────────────────────────────────────────────────
// POST /api/auth/register  →  { user } then auto-login
export const register = async ({ fullName, email, password }) => {
    // 1. Create account
    await api.post('/auth/register', { full_name: fullName, email, password });

    // 2. Automatically log them in right after creation
    return await login({ email, password });
};

// ── Login ──────────────────────────────────────────────────────────────
// POST /api/auth/login  →  { access_token } -> Then fetch /me -> return { user }
export const login = async ({ email, password }) => {
    // 1. Get token
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('access_token', data.access_token);
    if (data.refresh_token) {
        localStorage.setItem('refresh_token', data.refresh_token);
    }

    // 2. Fetch user details with the new token
    const user = await fetchMe();

    // 3. Store and return
    return { ...data, user };
};

// ── Logout ─────────────────────────────────────────────────────────────
export const logout = () => {
    clearSession();
};

// ── OAuth helpers ──────────────────────────────────────────────────────
// Redirect the browser to the backend OAuth initiation URLs
export const loginWithGoogle = () => {
    window.location.href = 'http://localhost:8000/api/auth/google/login';
};

export const loginWithGitHub = () => {
    window.location.href = 'http://localhost:8000/api/auth/github/login';
};

// Called by AuthCallback page after OAuth redirect
// /auth/callback?access_token=xxx&refresh_token=yyy&role=zzz
export const handleOAuthCallback = async (searchParams) => {
    const access_token = searchParams.get('access_token');
    const refresh_token = searchParams.get('refresh_token');

    if (!access_token) throw new Error('Missing token in OAuth callback');

    localStorage.setItem('access_token', access_token);
    if (refresh_token) {
        localStorage.setItem('refresh_token', refresh_token);
    }

    // Fetch full user details from backend using the token
    const user = await fetchMe();
    return { access_token, user };
};

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    login as apiLogin,
    register as apiRegister,
    logout as apiLogout,
    fetchMe,
    getStoredUser,
    getStoredToken,
    loginWithGoogle,
    loginWithGitHub,
} from '../services/authService';

// ── Context ────────────────────────────────────────────────────────────
const AuthContext = createContext(null);

// ── Provider ───────────────────────────────────────────────────────────
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(getStoredUser);
    const [loading, setLoading] = useState(true); // true while hydrating from token
    const navigate = useNavigate();

    // On mount: if there's a stored token, re-validate it against /api/auth/me
    useEffect(() => {
        const hydrate = async () => {
            if (getStoredToken()) {
                try {
                    const me = await fetchMe();
                    setUser(me);
                } catch {
                    // Token is stale / invalid — clear it
                    setUser(null);
                }
            }
            setLoading(false);
        };
        hydrate();
    }, []);

    // ── Login ──────────────────────────────────────────────────────────
    const login = useCallback(async (credentials) => {
        const data = await apiLogin(credentials);
        setUser(data.user);
        // Role-based redirect
        if (data.user.role === 'admin') {
            navigate('/admin');
        } else {
            navigate('/dashboard');
        }
        return data;
    }, [navigate]);

    // ── Register ───────────────────────────────────────────────────────
    const register = useCallback(async (payload) => {
        const data = await apiRegister(payload);
        setUser(data.user);
        if (data.user.role === 'admin') {
            navigate('/admin');
        } else {
            navigate('/dashboard');
        }
        return data;
    }, [navigate]);

    // ── Logout ─────────────────────────────────────────────────────────
    const logout = useCallback(() => {
        apiLogout();
        setUser(null);
        navigate('/');
    }, [navigate]);

    // ── Set user from OAuth callback ───────────────────────────────────
    const setUserFromOAuth = useCallback((userData) => {
        setUser(userData);
    }, []);

    const value = {
        user,
        loading,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
        setUserFromOAuth,
        loginWithGoogle,
        loginWithGitHub,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// ── Hook ───────────────────────────────────────────────────────────────
export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
    return ctx;
};

export default AuthContext;

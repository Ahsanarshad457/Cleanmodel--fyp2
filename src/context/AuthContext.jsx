import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';

// ── Context ────────────────────────────────────────────────────────────
const AuthContext = createContext(null);

// ── Provider ───────────────────────────────────────────────────────────
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); 
    const navigate = useNavigate();

    // ── Initialize Session & Auth Listener ─────────────────────────────────
    useEffect(() => {
        const initSession = async () => {
            const { data: { session }, error } = await supabase.auth.getSession();
            setUser(session?.user || null);
            setLoading(false);
        };
        initSession();

        const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
            setUser(session?.user || null);
            if (event === 'SIGNED_IN') {
                const emailInput = session?.user?.email || "";
                const isAdmin = emailInput.toLowerCase().includes("admin") || session?.user?.user_metadata?.role === 'admin';
                if (isAdmin) {
                    navigate('/admin', { replace: true });
                } else {
                    navigate('/dashboard', { replace: true });
                }
            } else if (event === 'SIGNED_OUT') {
                navigate('/', { replace: true });
            }
        });

        return () => {
            authListener?.subscription?.unsubscribe();
        };
    }, [navigate]);

    // ── Login with Password ─────────────────────────────────────────────────
    const login = useCallback(async (credentials) => {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: credentials.email,
            password: credentials.password
        });
        if (error) throw error;
        return data;
    }, []);

    // ── Register with Password ──────────────────────────────────────────────
    const register = useCallback(async (payload) => {
        const { data, error } = await supabase.auth.signUp({
            email: payload.email,
            password: payload.password,
            options: {
                data: {
                    name: payload.fullName,
                    role: 'user' // Default to user
                }
            }
        });
        if (error) throw error;
        return data;
    }, []);

    // ── Logout ─────────────────────────────────────────────────────────
    const logout = useCallback(async () => {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    }, []);

    // ── OAuth Auth ─────────────────────────────────────────────────────
    const loginWithGoogle = useCallback(async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: window.location.origin + '/dashboard' }
        });
        if (error) throw error;
    }, []);

    const loginWithGitHub = useCallback(async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'github',
            options: { redirectTo: window.location.origin + '/dashboard' }
        });
        if (error) throw error;
    }, []);

    // ── Fallback Set User ──────────────────────────────────────────────
    const setUserFromOAuth = useCallback((userData) => {
        setUser(userData);
    }, []);

    // ── Value Object ───────────────────────────────────────────────────
    const value = {
        user,
        loading,
        isAuthenticated: !!user,
        isAdmin: user?.email?.toLowerCase().includes("admin") || user?.user_metadata?.role === 'admin',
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

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Wraps routes that require authentication.
 *
 * Props:
 *  - adminOnly  {boolean}  – also require admin role
 *  - children   {ReactNode}
 *
 * Behaviour:
 *  - While auth state is hydrating (loading=true) → show nothing (prevents flash)
 *  - Not authenticated → redirect to /  (login page)
 *  - adminOnly and user is not admin → redirect to /dashboard
 */
const ProtectedRoute = ({ children, adminOnly = false }) => {
    const { isAuthenticated, isAdmin, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        // Silent loading — avoids redirecting while the token is being validated
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 border-4 border-[#233570] border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm text-gray-500 font-medium">Verifying session…</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        // Save the attempted URL so we can redirect back after login
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    if (adminOnly && !isAdmin) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
};

export default ProtectedRoute;

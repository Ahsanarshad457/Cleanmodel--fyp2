import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Layers, CheckCircle, XCircle } from 'lucide-react';
import { handleOAuthCallback, fetchMe } from '../services/authService';
import { useAuth } from '../context/AuthContext';

/**
 * Handles the redirect from Google / GitHub OAuth.
 * Backend sends: /auth/callback?token=<JWT>&role=<role>
 */
const AuthCallback = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { setUserFromOAuth } = useAuth();
    const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        const process = async () => {
            try {
                const { role } = handleOAuthCallback(searchParams);
                // Fetch full user profile now that the token is stored
                const me = await fetchMe();
                setUserFromOAuth(me);
                setStatus('success');

                setTimeout(() => {
                    if (role === 'admin') {
                        navigate('/admin', { replace: true });
                    } else {
                        navigate('/dashboard', { replace: true });
                    }
                }, 1200);
            } catch (err) {
                setStatus('error');
                setErrorMsg(err.message || 'Authentication failed. Please try again.');
            }
        };
        process();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-[#203D7A] via-[#1b5e80] to-[#148983]">
            <div className="bg-white rounded-2xl shadow-2xl px-12 py-14 flex flex-col items-center gap-5 max-w-sm w-full mx-4">
                <div className="h-16 w-16 bg-[#EEF2FF] rounded-2xl flex items-center justify-center mb-2">
                    <Layers className="h-8 w-8 text-[#233570]" />
                </div>

                {status === 'loading' && (
                    <>
                        <div className="w-10 h-10 border-4 border-[#233570] border-t-transparent rounded-full animate-spin" />
                        <p className="text-gray-700 font-semibold text-lg">Completing sign-in…</p>
                        <p className="text-gray-400 text-sm text-center">
                            Please wait while we verify your account.
                        </p>
                    </>
                )}

                {status === 'success' && (
                    <>
                        <CheckCircle className="w-12 h-12 text-emerald-500" />
                        <p className="text-gray-800 font-semibold text-lg">Signed in successfully!</p>
                        <p className="text-gray-400 text-sm text-center">Redirecting you to your dashboard…</p>
                    </>
                )}

                {status === 'error' && (
                    <>
                        <XCircle className="w-12 h-12 text-red-500" />
                        <p className="text-gray-800 font-semibold text-lg">Authentication Failed</p>
                        <p className="text-gray-400 text-sm text-center">{errorMsg}</p>
                        <button
                            onClick={() => navigate('/', { replace: true })}
                            className="mt-2 px-6 py-2.5 bg-[#233570] text-white text-sm font-semibold rounded-xl hover:bg-[#1a2856] transition-all"
                        >
                            Back to Login
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default AuthCallback;

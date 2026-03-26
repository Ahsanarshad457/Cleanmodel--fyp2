import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SignUp = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        role: 'Student',
        password: '',
        confirmPassword: '',
        agreedToTerms: false
    });

    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const { register } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            await register({
                fullName: formData.fullName,
                email: formData.email,
                password: formData.password
            });
            // Nav happens in AuthContext
        } catch (err) {
            const msg = err.response?.data?.detail || err.message || 'Registration failed.';
            setError(msg);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-[#203D7A] via-[#1b5e80] to-[#148983] py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="flex-grow flex flex-col items-center w-full max-w-[520px]">

                {/* Header Section */}
                <div className="text-center mb-6 pt-4">
                    <h2 className="text-[32px] font-semibold text-white tracking-wide leading-tight">
                        Clean Model System
                    </h2>
                    <p className="mt-1 text-base text-white/90 tracking-wide font-light">
                        UML Design Analysis Platform
                    </p>
                </div>

                {/* Card Section */}
                <div className="w-full bg-white px-10 py-10 rounded-[20px] shadow-2xl border border-white/20">
                    <h3 className="text-xl font-bold text-gray-900 tracking-tight">Create Account</h3>
                    <p className="text-[15px] text-gray-500 mb-6 mt-1.5 tracking-tight">Sign up to start analyzing your UML diagrams</p>

                    {error && (
                        <div className="mb-6 flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                            <span>{typeof error === 'string' ? error : JSON.stringify(error)}</span>
                        </div>
                    )}

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-sm font-bold text-gray-800 mb-1.5" htmlFor="fullName">Full Name</label>
                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                required
                                className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#263773]/50 focus:border-[#263773] text-[15px] transition-all text-gray-900 placeholder-gray-400"
                                placeholder="John Doe"
                                value={formData.fullName}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-800 mb-1.5" htmlFor="email">Email</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#263773]/50 focus:border-[#263773] text-[15px] transition-all text-gray-900 placeholder-gray-400"
                                placeholder="researcher@university.edu"
                                value={formData.email}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-800 mb-1.5" htmlFor="role">Role</label>
                            <select
                                id="role"
                                name="role"
                                required
                                className="w-full px-5 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#263773]/50 focus:border-[#263773] text-[15px] transition-all text-gray-900 appearance-none shadow-sm"
                                value={formData.role}
                                onChange={handleInputChange}
                                style={{
                                    backgroundImage: `url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23131313%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")`,
                                    backgroundRepeat: 'no-repeat',
                                    backgroundPosition: 'right 1rem top 50%',
                                    backgroundSize: '0.65rem auto',
                                }}
                            >
                                <option value="Student">Student</option>
                                <option value="Researcher">Researcher</option>
                                <option value="Professor">Professor</option>
                                <option value="Developer">Developer</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-800 mb-1.5" htmlFor="password">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#263773]/50 focus:border-[#263773] text-[15px] transition-all text-gray-900 placeholder-gray-400 tracking-widest"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-800 mb-1.5" htmlFor="confirmPassword">Confirm Password</label>
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                required
                                className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#263773]/50 focus:border-[#263773] text-[15px] transition-all text-gray-900 placeholder-gray-400 tracking-widest"
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div className="flex items-start pt-1 pb-1">
                            <div className="flex items-center h-5 group">
                                <input
                                    id="agreedToTerms"
                                    name="agreedToTerms"
                                    type="checkbox"
                                    required
                                    className="h-4 w-4 text-[#263773] focus:ring-[#263773] border-gray-400 rounded cursor-pointer bg-gray-50 transition-colors mt-0.5"
                                    checked={formData.agreedToTerms}
                                    onChange={handleInputChange}
                                />
                            </div>
                            <div className="ml-2.5 text-sm">
                                <label htmlFor="agreedToTerms" className="font-medium text-gray-500 cursor-pointer group-hover:text-gray-700 transition-colors">
                                    I agree to the <a href="#" className="hover:underline hover:text-gray-800">Terms of Service</a> and <a href="#" className="hover:underline hover:text-gray-800">Privacy Policy</a>
                                </label>
                            </div>
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={isLoading || !formData.agreedToTerms}
                                className="w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-[#233570] hover:bg-[#1a2856] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#233570] tracking-wide shadow-md hover:shadow-lg transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Creating...' : 'Create Account'}
                            </button>
                        </div>

                        <div className="text-center pt-3">
                            <p className="text-[15px] text-gray-500 tracking-tight">
                                Already have an account? <a href="/" className="font-bold text-[#233570] hover:underline hover:text-[#1a2856] transition-colors ml-1" onClick={(e) => { e.preventDefault(); navigate('/'); }}>Sign in</a>
                            </p>
                        </div>
                    </form>
                </div>
            </div>

            {/* Footer Text */}
            <div className="pb-6 pt-10">
                <p className="text-[13px] text-white/70 font-light tracking-wide text-center">
                    For academic and research purposes only
                </p>
            </div>
        </div>
    );
};

export default SignUp;

import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Upload,
    BarChart2,
    AlertTriangle,
    Wrench,
    MessageSquare,
    GitCompare,
    CheckCircle,
    FileText,
    LogOut,
    ShieldAlert,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Upload UML', path: '/upload', icon: <Upload size={18} /> },
    { name: 'Metrics', path: '/metrics', icon: <BarChart2 size={18} /> },
    { name: 'Smell Detection', path: '/smells', icon: <AlertTriangle size={18} /> },
    { name: 'Refactoring', path: '/refactoring', icon: <Wrench size={18} /> },
    { name: 'AI Prompt', path: '/ai-prompt', icon: <MessageSquare size={18} /> },
    { name: 'AI Comparison', path: '/ai-comparison', icon: <GitCompare size={18} /> },
    { name: 'Quality Analysis', path: '/quality', icon: <CheckCircle size={18} /> },
    { name: 'Report', path: '/reports', icon: <FileText size={18} /> },
];

/** Returns up to 2 uppercase initials from a full name */
const getInitials = (name = '') =>
    name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join('');

const Sidebar = () => {
    const { user, isAdmin, logout } = useAuth();

    const initials = getInitials(user?.name);
    const displayName = user?.name || 'User';
    const displayRole = user?.role === 'admin' ? 'Administrator' : 'Researcher';

    return (
        <aside className="w-[260px] bg-white border-r border-gray-100 flex flex-col h-screen fixed left-0 top-0 overflow-y-auto">
            {/* Logo */}
            <div className="pt-8 pb-6 px-6">
                <h2 className="text-[22px] font-bold text-[#203D7A] tracking-tight leading-tight">
                    Clean Model System
                </h2>
                <p className="text-[13px] text-gray-500 font-light mt-1 tracking-wide">
                    UML Analysis Platform
                </p>
            </div>

            {/* Nav items */}
            <nav className="flex-1 px-4 py-2 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] font-medium transition-all ${isActive
                                ? 'bg-[#1b3469] text-white shadow-md'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-[#203D7A]'
                            }`
                        }
                    >
                        {item.icon}
                        {item.name}
                    </NavLink>
                ))}
            </nav>

            {/* Bottom: user info + actions */}
            <div className="p-4 border-t border-gray-100 bg-white">
                {/* User info */}
                <div className="flex items-center gap-3 mb-4 px-2">
                    <div className="h-10 w-10 flex-shrink-0 bg-[#203D7A] rounded-full flex items-center justify-center text-white font-semibold shadow-sm text-sm">
                        {initials || '?'}
                    </div>
                    <div className="overflow-hidden">
                        <h4 className="text-[14px] font-bold text-gray-900 truncate">{displayName}</h4>
                        <p className="text-[12px] text-gray-500 truncate mt-0.5">{displayRole}</p>
                    </div>
                </div>

                {/* Admin Panel — only shown to admins */}
                {isAdmin && (
                    <NavLink
                        to="/admin"
                        className={({ isActive }) =>
                            `w-full flex justify-center items-center gap-2 py-2.5 px-4 border rounded-xl text-[13px] font-semibold transition-colors mb-2 ${isActive
                                ? 'bg-[#1b3469] text-white border-[#1b3469]'
                                : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                            }`
                        }
                    >
                        <ShieldAlert size={15} />
                        Admin Panel
                    </NavLink>
                )}

                {/* Logout */}
                <button
                    onClick={logout}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors w-full"
                >
                    <LogOut size={16} />
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;

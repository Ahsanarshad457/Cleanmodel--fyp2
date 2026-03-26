import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Settings,
    ScrollText,
    FileText,
    LogOut,
    ArrowLeft
} from 'lucide-react';

const AdminSidebar = () => {
    const navigate = useNavigate();

    const navItems = [
        { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={18} /> },
        { name: 'User Management', path: '/admin/users', icon: <Users size={18} /> },
        { name: 'Rule Management', path: '/admin/rules', icon: <Settings size={18} /> },
        { name: 'System Logs', path: '/admin/logs', icon: <ScrollText size={18} /> },
        { name: 'Reports', path: '/admin/reports', icon: <FileText size={18} /> },
    ];

    return (
        <aside className="w-[260px] bg-white border-r border-gray-100 flex flex-col h-screen fixed left-0 top-0 overflow-y-auto">
            <div className="pt-8 pb-6 px-6">
                <h2 className="text-[20px] font-bold text-[#203D7A] tracking-tight leading-tight">Admin Panel</h2>
                <p className="text-[13px] text-gray-500 font-light mt-1">System Management</p>
            </div>

            <nav className="flex-1 px-4 py-2 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        end={item.path === '/admin'}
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

            <div className="p-4 border-t border-gray-100 bg-white flex flex-col gap-2">
                <button
                    onClick={() => navigate('/dashboard')}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gray-50 border border-gray-200 text-gray-700 text-[13px] font-semibold rounded-xl hover:bg-gray-100 transition-colors"
                >
                    <ArrowLeft size={15} />
                    Back to App
                </button>
                <NavLink
                    to="/"
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold text-gray-600 hover:bg-gray-50 hover:text-red-600 transition-colors w-full"
                >
                    <LogOut size={16} />
                    Logout
                </NavLink>
            </div>
        </aside>
    );
};

export default AdminSidebar;

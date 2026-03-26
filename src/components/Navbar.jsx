import React from 'react';
import { Bell, User } from 'lucide-react';

const Navbar = () => {
    return (
        <header className="bg-white border-b border-gray-200">
            <div className="flex h-16 items-center justify-between px-6">
                <h1 className="text-xl font-semibold text-gray-800">Clean Model System</h1>
                <div className="flex items-center gap-4">
                    <button className="text-gray-500 hover:text-gray-700">
                        <Bell size={20} />
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                            A
                        </div>
                        <span className="text-sm font-medium text-gray-700">Admin</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;

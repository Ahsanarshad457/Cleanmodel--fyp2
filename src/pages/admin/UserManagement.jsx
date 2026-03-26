import React from 'react';
import { Users, Search, Shield, Trash2 } from 'lucide-react';

const users = [
    { name: 'John Doe', email: 'john.doe@university.edu', role: 'Researcher', status: 'Active', joined: '2024-01-15' },
    { name: 'Jane Smith', email: 'jane.smith@research.org', role: 'Student', status: 'Active', joined: '2024-01-20' },
    { name: 'Bob Wilson', email: 'bob.wilson@tech.com', role: 'Researcher', status: 'Inactive', joined: '2024-02-01' },
    { name: 'Alice Brown', email: 'alice.brown@edu.net', role: 'Student', status: 'Active', joined: '2024-02-10' },
    { name: 'Charlie Lee', email: 'charlie.lee@uni.edu', role: 'Researcher', status: 'Active', joined: '2024-02-20' },
];

const UserManagement = () => (
    <div className="p-8 max-w-[1400px] mx-auto pt-10 font-sans animate-in fade-in duration-500">
        <div className="mb-8">
            <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">User Management</h1>
            <p className="text-[14px] text-gray-500 mt-1">Manage system users and their roles</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 flex-1 max-w-sm">
                    <Search size={16} className="text-gray-400" />
                    <input type="text" placeholder="Search users..." className="bg-transparent text-[13px] outline-none text-gray-700 w-full placeholder-gray-400" />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-[12px] font-bold text-gray-500 uppercase tracking-wider border-b border-gray-100">
                            <th className="pb-4 px-4">Name</th>
                            <th className="pb-4 px-4">Email</th>
                            <th className="pb-4 px-4">Role</th>
                            <th className="pb-4 px-4">Status</th>
                            <th className="pb-4 px-4">Joined</th>
                            <th className="pb-4 px-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {users.map((u, idx) => (
                            <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-4 py-4 text-[13px] font-semibold text-gray-900">{u.name}</td>
                                <td className="px-4 py-4 text-[13px] text-gray-500">{u.email}</td>
                                <td className="px-4 py-4">
                                    <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded text-[11px] font-bold border border-blue-100">{u.role}</span>
                                </td>
                                <td className="px-4 py-4">
                                    <span className={`px-2.5 py-1 rounded text-[11px] font-bold border ${u.status === 'Active' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-gray-50 text-gray-500 border-gray-200'}`}>
                                        {u.status}
                                    </span>
                                </td>
                                <td className="px-4 py-4 text-[13px] text-gray-500">{u.joined}</td>
                                <td className="px-4 py-4 flex items-center gap-3">
                                    <button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 transition-colors"><Shield size={16} /></button>
                                    <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-400 transition-colors"><Trash2 size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);

export default UserManagement;

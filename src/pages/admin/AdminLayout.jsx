import React from 'react';
import AdminSidebar from '../../components/AdminSidebar';

const AdminLayout = ({ children }) => {
    return (
        <div className="flex h-screen bg-[#F8FAFC] font-sans text-gray-900">
            <AdminSidebar />
            <div className="flex-1 flex flex-col overflow-hidden pl-[260px]">
                <main className="flex-1 overflow-x-hidden overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;

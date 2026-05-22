import React from 'react';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';

const AdminLayout = ({ children }) => {
    return (
        <div className="flex">
            <AdminSidebar />

            <div className="ml-[250px] w-full">
                <AdminHeader />

                {/* Main Page Content */}
                <div className="mt-[80px] p-6">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;
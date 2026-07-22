import React, { useState, useEffect } from 'react'
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';

const AdminLayout = ({ children }) => {

    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [newOrders, setNewOrders] = useState(0)

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/dashboard_metrics/').then(res => res.json()).then(data => { setNewOrders(data.new_orders) })
    }, []);

    return (
        <div className="flex">
            <AdminSidebar />

            <div className="ml-[250px] w-full">
                <AdminHeader newOrders={newOrders} />

                {/* Main Page Content */}
                <div className="mt-[80px] p-6">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;
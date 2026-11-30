import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
    Search,
    MessageSquare,
    Users,
    Activity,
    ChevronLeft,
    ChevronRight,
    Eye,
} from "lucide-react";
import AdminLayout from "../components/AdminLayout";
import { useNavigate } from "react-router-dom";

const AgentLog = () => {
    const [conversations, setConversations] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const [currentPage, setCurrentPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10);

    const [search, setSearch] = useState("");

    const totalPages = Math.ceil(totalCount / pageSize);

    const fetchConversations = async () => {
        try {
            setLoading(true);

            const adminUser = localStorage.getItem("adminUser")



            const params = new URLSearchParams({
                page: currentPage,
                page_size: pageSize,
                search: search,
            });

            const response = await fetch(
                `http://127.0.0.1:8000/api/ai-assistant/view_agentLogs/?${params.toString()}`,
                {
                    method: "GET",

                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch conversations");
            }

            const data = await response.json();

            setConversations(data.results || []);
            setTotalCount(data.count || 0);

        } catch (error) {
            console.error("Error fetching conversations:", error);
            toast.error("Unable to load AI conversations");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchConversations();
    }, [currentPage, pageSize, search]);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const handlePageSizeChange = (e) => {
        setPageSize(Number(e.target.value));
        setCurrentPage(1);
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
        setCurrentPage(1);
    };

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
        });
    };

    return (
        <AdminLayout>
            <div className="min-h-screen bg-gray-50 p-4 md:p-6">

                <div className="mb-6 rounded-xl bg-gradient-to-r from-rose-900 via-rose-800 to-rose-600 p-5 text-white shadow">
                    <h1 className="text-2xl font-bold">
                        AI Conversation Monitoring
                    </h1>
                    <p className="mt-1 text-sm text-rose-100">
                        Monitor customer conversations and AI agent activities.
                    </p>
                </div>

                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

                    <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Total Conversations
                                </p>
                                <h2 className="mt-1 text-2xl font-bold text-gray-800">
                                    {totalCount}
                                </h2>
                            </div>
                            <div className="rounded-lg bg-rose-100 p-3 text-rose-700">
                                <MessageSquare size={22} />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Conversations on This Page
                                </p>
                                <h2 className="mt-1 text-2xl font-bold text-gray-800">
                                    {conversations.length}
                                </h2>
                            </div>
                            <div className="rounded-lg bg-pink-100 p-3 text-pink-700">
                                <Users size={22} />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Active on This Page
                                </p>
                                <h2 className="mt-1 text-2xl font-bold text-gray-800">
                                    {conversations.filter((c) => c.is_active).length}
                                </h2>
                            </div>
                            <div className="rounded-lg bg-green-100 p-3 text-green-700">
                                <Activity size={22} />
                            </div>
                        </div>
                    </div>

                </div>

                <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

                    <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-4 sm:flex-row sm:items-center">

                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">
                                Customer Conversations
                            </h2>
                            <p className="text-sm text-gray-500">
                                View customer messages and agent involvement.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">

                            <div className="relative">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type="text"
                                    placeholder="Search customer..."
                                    value={search}
                                    onChange={handleSearch}
                                    className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-3 text-sm outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-100 sm:w-56"
                                />
                            </div>

                            <select
                                value={pageSize}
                                onChange={handlePageSizeChange}
                                className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-rose-500"
                            >
                                <option value={10}>10 per page</option>
                                <option value={20}>20 per page</option>
                                <option value={50}>50 per page</option>
                            </select>

                        </div>
                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full min-w-[950px] text-left text-sm">

                            <thead className="bg-gradient-to-r from-rose-700 via-rose-600 to-pink-600 text-white">
                                <tr>
                                    <th className="px-5 py-3 font-semibold">Customer</th>
                                    <th className="px-5 py-3 font-semibold">Messages</th>
                                    <th className="px-5 py-3 font-semibold">Support Agent</th>
                                    <th className="px-5 py-3 font-semibold">Manager Agent</th>
                                    <th className="px-5 py-3 font-semibold">Risk Agent</th>
                                    <th className="px-5 py-3 font-semibold">Last Activity</th>
                                    <th className="px-5 py-3 font-semibold">Status</th>
                                    <th className="px-5 py-3 text-center font-semibold">Action</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">

                                {loading ? (
                                    <tr>
                                        <td colSpan="8" className="py-10 text-center text-gray-500">
                                            Loading conversations...
                                        </td>
                                    </tr>
                                ) : conversations.length === 0 ? (
                                    <tr>
                                        <td colSpan="8" className="py-10 text-center text-gray-500">
                                            No conversations found.
                                        </td>
                                    </tr>
                                ) : (
                                    conversations.map((conversation) => (
                                        <tr
                                            key={conversation.id}
                                            className="transition hover:bg-rose-50"
                                        >
                                            <td className="px-5 py-4">
                                                <p className="font-semibold text-gray-800">
                                                    {conversation.customer_name}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {conversation.customer_email}
                                                </p>
                                                <p className="mt-1 text-xs text-gray-400">
                                                    ID: #{conversation.id}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4 font-medium text-gray-700">
                                                {conversation.message_count}
                                            </td>

                                            <td className="px-5 py-4">
                                                <AgentBadge active={conversation.support_involved} />
                                            </td>

                                            <td className="px-5 py-4">
                                                <AgentBadge active={conversation.manager_involved} />
                                            </td>

                                            <td className="px-5 py-4">
                                                <AgentBadge active={conversation.risk_assessed} />
                                            </td>

                                            <td className="px-5 py-4 text-gray-600">
                                                {formatDate(conversation.last_activity)}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-medium ${conversation.is_active
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-gray-100 text-gray-600"
                                                        }`}
                                                >
                                                    {conversation.is_active ? "Active" : "Inactive"}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4 text-center">
                                                <button
                                                    onClick={() => navigate(`/admin/agent-logs/${conversation.id}`)}
                                                    className="inline-flex items-center gap-1 rounded-lg bg-rose-700 px-3 py-2 text-xs font-medium text-white transition hover:bg-rose-800"
                                                >
                                                    <Eye size={15} />
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}

                            </tbody>
                        </table>
                    </div>

                    <div className="flex flex-col justify-between gap-3 border-t border-gray-100 px-4 py-4 sm:flex-row sm:items-center">

                        <p className="text-sm text-gray-500">
                            Showing{" "}
                            <span className="font-semibold text-gray-800">
                                {totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1}
                            </span>
                            {" "}to{" "}
                            <span className="font-semibold text-gray-800">
                                {Math.min(currentPage * pageSize, totalCount)}
                            </span>
                            {" "}of{" "}
                            <span className="font-semibold text-gray-800">
                                {totalCount}
                            </span>
                            {" "}conversations
                        </p>

                        <div className="flex items-center gap-2">

                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1 || loading}
                                className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronLeft size={16} />
                                Previous
                            </button>

                            <span className="rounded-lg bg-rose-700 px-3 py-2 text-sm font-medium text-white">
                                {currentPage} / {Math.max(totalPages, 1)}
                            </span>

                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage >= totalPages || loading}
                                className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                                <ChevronRight size={16} />
                            </button>

                        </div>
                    </div>

                </div>
            </div>
        </AdminLayout>
    );
};

const AgentBadge = ({ active }) => (
    <span
        className={`rounded-full px-3 py-1 text-xs font-medium ${active
            ? "bg-green-100 text-green-700"
            : "bg-gray-100 text-gray-500"
            }`}
    >
        {active ? "Involved" : "Not involved"}
    </span>
);

export default AgentLog;

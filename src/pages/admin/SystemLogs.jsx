import React, { useState } from 'react';
import { Activity, CheckCircle2, AlertCircle, Info, Search } from 'lucide-react';

const activityLogs = [
    { timestamp: '2026-01-22 14:32:15', user: 'john.doe@university.edu', action: 'Analysis completed', details: 'ShoppingCart.puml', status: 'Success' },
    { timestamp: '2026-01-22 14:29:42', user: 'jane.smith@research.org', action: 'UML upload', details: 'UserManagement.puml', status: 'Success' },
    { timestamp: '2026-01-22 14:18:56', user: 'bob.wilson@tech.com', action: 'AI API call', details: 'GPT-4 comparison', status: 'Success' },
    { timestamp: '2026-01-22 14:10:21', user: 'alice.brown@edu.net', action: 'Report generated', details: 'PDF export', status: 'Success' },
    { timestamp: '2026-01-22 13:46:18', user: 'charlie.davis@uni.cc', action: 'Parsing failed', details: 'Invalid syntax', status: 'Error' },
    { timestamp: '2026-01-22 13:58:40', user: 'john.doe@university.edu', action: 'Rule configuration', details: 'CBO threshold updated', status: 'Info' },
];

const apiUsage = [
    { model: 'GPT-4', today: 42, month: 1234, avgTime: '2.3s', success: '98.5%', successClass: 'text-emerald-500' },
    { model: 'Claude', today: 38, month: 1087, avgTime: '1.9s', success: '99.1%', successClass: 'text-emerald-500' },
    { model: 'Gemini', today: 35, month: 1100, avgTime: '2.1s', success: '97.8%', successClass: 'text-emerald-500' },
];

const StatusBadge = ({ status }) => {
    const styles = {
        Success: 'bg-green-50 text-green-700 border-green-200',
        Error: 'bg-red-50 text-red-600 border-red-200',
        Info: 'bg-blue-50 text-blue-600 border-blue-200',
    };
    const icons = {
        Success: <CheckCircle2 size={12} strokeWidth={2.5} />,
        Error: <AlertCircle size={12} strokeWidth={2.5} />,
        Info: <Info size={12} strokeWidth={2.5} />,
    };
    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${styles[status]}`}>
            {icons[status]} {status}
        </span>
    );
};

const SystemLogs = () => {
    const [search, setSearch] = useState('');

    const filtered = activityLogs.filter(log =>
        log.user.toLowerCase().includes(search.toLowerCase()) ||
        log.action.toLowerCase().includes(search.toLowerCase()) ||
        log.details.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-8 max-w-[1400px] mx-auto pt-10 font-sans animate-in fade-in duration-500">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">System Logs</h1>
                <p className="text-[14px] text-gray-500 mt-1">Monitor system activity and API usage</p>
            </div>

            {/* Activity Logs Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <h2 className="text-[15px] font-bold text-gray-900">Activity Logs</h2>
                        <p className="text-[12px] text-gray-400 mt-1">Real-time system events and user actions</p>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 w-64">
                        <Search size={14} className="text-gray-400 flex-shrink-0" />
                        <input
                            type="text"
                            placeholder="Search logs..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-transparent text-[13px] outline-none text-gray-700 w-full placeholder-gray-400"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[700px]">
                        <thead>
                            <tr className="text-[12px] font-bold text-gray-500 uppercase tracking-wider border-b border-gray-100">
                                <th className="pb-4 px-4">Timestamp</th>
                                <th className="pb-4 px-4">User</th>
                                <th className="pb-4 px-4">Action</th>
                                <th className="pb-4 px-4">Details</th>
                                <th className="pb-4 px-4 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filtered.map((log, idx) => (
                                <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-4 py-4 text-[12px] font-mono text-gray-500">{log.timestamp}</td>
                                    <td className="px-4 py-4 text-[13px] font-semibold text-gray-900">{log.user}</td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-2 text-[13px] font-medium text-gray-600">
                                            <Activity size={14} className="text-[#203D7A] flex-shrink-0" />
                                            {log.action}
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-[13px] text-[#203D7A] font-medium">{log.details}</td>
                                    <td className="px-4 py-4 text-right">
                                        <StatusBadge status={log.status} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* AI API Usage Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <div className="mb-6">
                    <h2 className="text-[15px] font-bold text-gray-900">AI API Usage</h2>
                    <p className="text-[12px] text-gray-400 mt-1">Monitor AI model API calls and costs</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                            <tr className="text-[12px] font-bold text-gray-500 uppercase tracking-wider border-b border-gray-100">
                                <th className="pb-4 px-4">Model</th>
                                <th className="pb-4 px-4">Calls (Today)</th>
                                <th className="pb-4 px-4">Calls (Month)</th>
                                <th className="pb-4 px-4">Avg Response Time</th>
                                <th className="pb-4 px-4">Success Rate</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {apiUsage.map((api, idx) => (
                                <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-4 py-4 text-[14px] font-bold text-gray-900">{api.model}</td>
                                    <td className="px-4 py-4 text-[14px] font-bold text-[#f59e0b]">{api.today}</td>
                                    <td className="px-4 py-4 text-[14px] font-medium text-gray-700">{api.month.toLocaleString()}</td>
                                    <td className="px-4 py-4 text-[14px] font-bold text-[#203D7A]">{api.avgTime}</td>
                                    <td className={`px-4 py-4 text-[14px] font-bold ${api.successClass}`}>{api.success}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
};

export default SystemLogs;

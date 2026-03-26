import React from 'react';
import { Users, FileText, Activity, TrendingUp } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const AdminDashboard = () => {

    const lineData = {
        labels: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'],
        datasets: [
            {
                label: 'Analyses',
                data: [46, 48, 47, 62, 55, 75],
                borderColor: '#203D7A',
                backgroundColor: 'rgba(32, 61, 122, 0.06)',
                borderWidth: 2.5,
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#203D7A',
                pointBorderWidth: 2,
                fill: true
            }
        ]
    };

    const lineOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(255,255,255,0.95)',
                titleColor: '#1f2937',
                bodyColor: '#4b5563',
                borderColor: '#e5e7eb',
                borderWidth: 1,
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: '#f3f4f6', drawBorder: false },
                ticks: { stepSize: 20, color: '#9ca3af', font: { size: 11 } }
            },
            x: {
                grid: { display: false, drawBorder: false },
                ticks: { color: '#9ca3af', font: { size: 11 } }
            }
        }
    };

    const stats = [
        { label: 'Total Users', value: '248', sub: '+12 this month', icon: <Users size={20} className="text-blue-500" /> },
        { label: 'Total Analyses', value: '1,247', sub: '+73 this month', icon: <FileText size={20} className="text-teal-500" /> },
        { label: 'Active Sessions', value: '42', sub: 'Currently online', icon: <Activity size={20} className="text-yellow-500" /> },
        { label: 'AI API Calls', value: '3,421', sub: 'This month', icon: <TrendingUp size={20} className="text-blue-400" /> }
    ];

    const recentActivity = [
        { user: 'john.doe@university.edu', action: 'Completed analysis', time: '2 min ago' },
        { user: 'jane.smith@research.org', action: 'Uploaded UML', time: '15 min ago' },
        { user: 'bob.wilson@tech.com', action: 'Generated AI prompt', time: '32 min ago' },
        { user: 'alice.brown@edu.net', action: 'Downloaded report', time: '1 hour ago' }
    ];

    return (
        <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-500 pt-10 font-sans">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">Admin Dashboard</h1>
                <p className="text-[14px] text-gray-500 mt-1">System overview and statistics</p>
            </div>

            {/* Top Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                {stats.map((card, idx) => (
                    <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-[13px] font-medium text-gray-500">{card.label}</h3>
                            {card.icon}
                        </div>
                        <h2 className="text-[26px] font-bold text-gray-900 leading-none mb-2">{card.value}</h2>
                        <p className="text-[12px] text-gray-400 font-medium">{card.sub}</p>
                    </div>
                ))}
            </div>

            {/* Middle: Line Chart + Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">

                {/* Left: Line Chart */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col">
                    <div className="mb-6">
                        <h2 className="text-[15px] font-bold text-gray-900">System Usage Trend</h2>
                    </div>
                    <div className="flex-1 min-h-[220px] relative">
                        <Line data={lineData} options={lineOptions} />
                    </div>
                </div>

                {/* Right: Recent Activity */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col">
                    <div className="mb-6">
                        <h2 className="text-[15px] font-bold text-gray-900">Recent Activity</h2>
                    </div>
                    <div className="flex flex-col divide-y divide-gray-50">
                        {recentActivity.map((item, idx) => (
                            <div key={idx} className="flex items-start justify-between py-4 first:pt-0">
                                <div>
                                    <p className="text-[13px] font-bold text-gray-900">{item.user}</p>
                                    <p className="text-[12px] text-gray-500 mt-0.5">{item.action}</p>
                                </div>
                                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap ml-4 mt-0.5">{item.time}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminDashboard;

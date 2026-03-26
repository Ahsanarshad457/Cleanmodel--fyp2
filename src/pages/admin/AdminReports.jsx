import React from 'react';
import { Download, FileText, Users, BarChart2, TrendingUp, GitCompare } from 'lucide-react';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const AdminReports = () => {

    const barData = {
        labels: ['Student', 'Researcher', 'Engineer', 'Faculty'],
        datasets: [{
            data: [98, 72, 52, 26],
            backgroundColor: '#203D7A',
            borderRadius: 4,
            barPercentage: 0.55,
        }]
    };

    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { backgroundColor: 'rgba(255,255,255,0.95)', titleColor: '#1f2937', bodyColor: '#4b5563', borderColor: '#e5e7eb', borderWidth: 1 } },
        scales: {
            y: { beginAtZero: true, max: 100, grid: { color: '#f3f4f6', drawBorder: false }, ticks: { stepSize: 25, color: '#9ca3af', font: { size: 11 } } },
            x: { grid: { display: false, drawBorder: false }, ticks: { color: '#9ca3af', font: { size: 11 } } }
        }
    };

    const doughnutData = {
        labels: ['GPT-4', 'Claude', 'Gemini'],
        datasets: [{
            data: [42, 25, 33],
            backgroundColor: ['#203D7A', '#14b8a6', '#f59e0b'],
            borderWidth: 0,
            hoverOffset: 4
        }]
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: { backgroundColor: 'rgba(255,255,255,0.95)', titleColor: '#1f2937', bodyColor: '#4b5563', borderColor: '#e5e7eb', borderWidth: 1 }
        },
        cutout: '0%'
    };

    const stats = [
        { label: 'Total Users', value: '248', icon: <Users size={20} className="text-blue-500" /> },
        { label: 'Total Analyses', value: '1,247', icon: <FileText size={20} className="text-teal-500" /> },
        { label: 'Avg Quality Score', value: '7.4/10', icon: <TrendingUp size={20} className="text-yellow-500" /> },
        { label: 'AI Comparisons', value: '342', icon: <GitCompare size={20} className="text-blue-400" /> },
    ];

    const reports = [
        { title: 'Monthly Usage Report', desc: 'User activity and system usage for January 2026' },
        { title: 'AI Model Comparison', desc: 'Detailed comparison of GPT-4, Claude, and Gemini outputs' },
        { title: 'Quality Metrics Summary', desc: 'Aggregated quality scores and trends' },
    ];

    return (
        <div className="p-8 max-w-[1400px] mx-auto pt-10 font-sans animate-in fade-in duration-500">

            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">Admin Reports</h1>
                    <p className="text-[14px] text-gray-500 mt-1">System analytics and usage statistics</p>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-[#203D7A] text-white text-[13px] font-semibold rounded-xl hover:bg-[#1a2856] transition-colors shadow-sm">
                    <Download size={16} />
                    Export Report
                </button>
            </div>

            {/* Top Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                {stats.map((card, idx) => (
                    <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <div className="flex justify-between items-start mb-5">
                            <h3 className="text-[13px] font-medium text-gray-500">{card.label}</h3>
                            {card.icon}
                        </div>
                        <h2 className="text-[26px] font-bold text-gray-900 leading-none">{card.value}</h2>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6 mb-6">

                {/* Bar Chart: Usage by Role */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col">
                    <div className="mb-6">
                        <h2 className="text-[15px] font-bold text-gray-900">Usage by User Role</h2>
                        <p className="text-[12px] text-gray-400 mt-1">Distribution of analyses across user types</p>
                    </div>
                    <div className="flex-1 min-h-[220px] relative">
                        <Bar data={barData} options={barOptions} />
                    </div>
                </div>

                {/* Doughnut Chart: AI Model Preference */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col">
                    <div className="mb-6">
                        <h2 className="text-[15px] font-bold text-gray-900">AI Model Preference</h2>
                        <p className="text-[12px] text-gray-400 mt-1">Distribution of model usage this month</p>
                    </div>

                    <div className="flex items-center justify-center gap-8 flex-1">
                        <div className="w-[190px] h-[190px] relative flex-shrink-0">
                            <Doughnut data={doughnutData} options={doughnutOptions} />
                        </div>
                        <div className="flex flex-col gap-4">
                            {[
                                { label: 'GPT-4', percent: '42%', color: 'bg-[#203D7A]' },
                                { label: 'Claude', percent: '25%', color: 'bg-[#14b8a6]' },
                                { label: 'Gemini', percent: '33%', color: 'bg-[#f59e0b]' },
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <div className={`w-3 h-3 rounded-full flex-shrink-0 ${item.color}`} />
                                    <span className="text-[13px] font-semibold text-gray-700">{item.label}</span>
                                    <span className="text-[13px] text-gray-400 font-medium">{item.percent}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>

            {/* Available Reports */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <div className="mb-6">
                    <h2 className="text-[15px] font-bold text-gray-900">Available Reports</h2>
                    <p className="text-[12px] text-[#203D7A] mt-1 font-medium">Download detailed analytics reports</p>
                </div>

                <div className="flex flex-col divide-y divide-gray-50">
                    {reports.map((r, idx) => (
                        <div key={idx} className="flex items-center justify-between py-5 first:pt-0 last:pb-0">
                            <div className="flex items-start gap-4">
                                <div className="h-9 w-9 bg-blue-50 rounded-lg flex items-center justify-center text-[#203D7A] flex-shrink-0 mt-0.5">
                                    <FileText size={18} strokeWidth={1.8} />
                                </div>
                                <div>
                                    <h3 className="text-[14px] font-bold text-gray-900">{r.title}</h3>
                                    <p className="text-[12px] text-gray-400 mt-0.5">{r.desc}</p>
                                </div>
                            </div>
                            <button className="flex items-center gap-2 text-[13px] font-semibold text-[#203D7A] hover:text-[#1a2856] transition-colors px-1 py-1">
                                <Download size={16} />
                                Download
                            </button>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default AdminReports;

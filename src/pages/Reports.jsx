import React from 'react';
import { Download, AlertCircle, AlertTriangle, CheckCircle2, Check } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Reports = () => {

    const beforeAfterData = {
        labels: ['Before', 'After'],
        datasets: [
            {
                label: 'Design Smells',
                data: [15, 6],
                backgroundColor: ['#f59e0b', '#14b8a6'],
                borderRadius: 4,
                barPercentage: 0.55,
            }
        ]
    };

    const beforeAfterOptions = {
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
                max: 16,
                grid: { color: '#f3f4f6', drawBorder: false },
                ticks: { stepSize: 4, color: '#9ca3af', font: { size: 11 } }
            },
            x: {
                grid: { display: false, drawBorder: false },
                ticks: { color: '#9ca3af', font: { size: 11 } }
            }
        }
    };

    return (
        <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-500 pt-10 font-sans">

            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">Analysis Report</h1>
                    <p className="text-[14px] text-gray-500 mt-1">Complete summary of your UML analysis</p>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-[#203D7A] text-white text-[13px] font-semibold rounded-xl hover:bg-[#1a2856] transition-colors shadow-sm">
                    <Download size={16} />
                    Download PDF
                </button>
            </div>

            {/* Analysis Summary Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
                <h2 className="text-[15px] font-bold text-gray-900 mb-1">Analysis Summary</h2>
                <p className="text-[12px] text-gray-400 mb-7">ShoppingCart.puml • Analyzed on January 22, 2026</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <p className="text-[12px] text-gray-500 font-medium mb-2">Total Classes</p>
                        <p className="text-[24px] font-bold text-gray-900">5</p>
                    </div>
                    <div>
                        <p className="text-[12px] text-[#203D7A] font-bold mb-2">Design Smells</p>
                        <p className="text-[24px] font-bold text-gray-900">15</p>
                    </div>
                    <div>
                        <p className="text-[12px] text-gray-500 font-medium mb-2">Quality Score</p>
                        <p className="text-[24px] font-bold text-gray-900">7.2/10</p>
                    </div>
                    <div>
                        <p className="text-[12px] text-gray-500 font-medium mb-2">Status</p>
                        <span className="inline-block px-3 py-1 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded text-[12px] font-bold">
                            Needs Improvement
                        </span>
                    </div>
                </div>
            </div>

            {/* Middle Row: Metrics Summary + Before/After Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 mb-6">

                {/* Left: Metrics Summary */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col gap-5">
                    <h2 className="text-[15px] font-bold text-gray-900 -mb-1">Metrics Summary</h2>

                    {/* High Risk */}
                    <div className="bg-red-50/60 border border-red-100 rounded-xl p-5">
                        <div className="flex items-center gap-2 mb-3">
                            <AlertCircle size={16} className="text-red-500 stroke-[2.5]" />
                            <h3 className="text-[13px] font-bold text-red-800">High Risk Classes</h3>
                        </div>
                        <ul className="flex flex-col gap-1.5 pl-6">
                            <li className="text-[12px] font-medium text-red-700">• ShoppingCart (CBO: 8, WMC: 15)</li>
                            <li className="text-[12px] font-medium text-red-700">• Order (CBO: 6, RFC: 18)</li>
                        </ul>
                    </div>

                    {/* Medium Risk */}
                    <div className="bg-yellow-50/60 border border-yellow-100 rounded-xl p-5">
                        <div className="flex items-center gap-2 mb-3">
                            <AlertTriangle size={16} className="text-yellow-500 stroke-[2.5]" />
                            <h3 className="text-[13px] font-bold text-yellow-800">Medium Risk Classes</h3>
                        </div>
                        <ul className="flex flex-col gap-1.5 pl-6">
                            <li className="text-[12px] font-medium text-yellow-700">• Payment (LCOM: 0.45)</li>
                            <li className="text-[12px] font-medium text-yellow-700">• User (CBO: 4)</li>
                        </ul>
                    </div>

                    {/* Low Risk */}
                    <div className="bg-green-50/60 border border-green-100 rounded-xl p-5">
                        <div className="flex items-center gap-2 mb-3">
                            <CheckCircle2 size={16} className="text-green-500 stroke-[2.5]" />
                            <h3 className="text-[13px] font-bold text-green-800">Low Risk Classes</h3>
                        </div>
                        <ul className="flex flex-col gap-1.5 pl-6">
                            <li className="text-[12px] font-medium text-green-700">• Product (CBO: 3, WMC: 5)</li>
                        </ul>
                    </div>
                </div>

                {/* Right: Before vs After Chart */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col">
                    <div className="mb-6">
                        <h2 className="text-[15px] font-bold text-gray-900">Before vs After Refactoring</h2>
                        <p className="text-[12px] text-gray-400 mt-1">Projected improvement results</p>
                    </div>
                    <div className="flex-1 min-h-[200px] relative">
                        <Bar data={beforeAfterData} options={beforeAfterOptions} />
                    </div>
                    <div className="mt-5 flex items-center gap-2 bg-blue-50/60 border border-blue-100 rounded-xl px-5 py-3">
                        <span className="text-[12px] text-blue-700 font-medium">
                            📊 Expected 60% reduction in design smells after refactoring
                        </span>
                    </div>
                </div>

            </div>

            {/* Detailed Findings */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-[15px] font-bold text-gray-900 mb-1">Detailed Findings</h2>
                <p className="text-[12px] text-gray-400 mb-8">Complete list of issues and recommendations</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">

                    {/* Left: Design Smells */}
                    <div>
                        <h3 className="text-[13px] font-bold text-gray-900 mb-5">Design Smells (3 found)</h3>
                        <div className="flex flex-col gap-5">
                            <div>
                                <p className="text-[13px] font-semibold text-gray-800 mb-1">1. God Class - <span className="text-gray-500 font-medium">ShoppingCart</span></p>
                                <p className="text-[12px] text-gray-500">Class has too many responsibilities</p>
                            </div>
                            <div>
                                <p className="text-[13px] font-semibold text-gray-800 mb-1">2. Data Class - <span className="text-gray-500 font-medium">Product</span></p>
                                <p className="text-[12px] text-gray-500">Contains only data without behavior</p>
                            </div>
                            <div>
                                <p className="text-[13px] font-semibold text-gray-800 mb-1">3. High Coupling - <span className="text-gray-500 font-medium">Order</span></p>
                                <p className="text-[12px] text-gray-500">Tightly coupled to multiple classes</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Recommendations */}
                    <div>
                        <h3 className="text-[13px] font-bold text-gray-900 mb-5">Recommendations</h3>
                        <div className="flex flex-col gap-4">
                            {[
                                'Extract responsibilities from ShoppingCart into separate classes',
                                'Add business logic methods to Product class',
                                'Introduce interfaces to reduce coupling in Order class'
                            ].map((rec, idx) => (
                                <div key={idx} className="flex items-start gap-2.5">
                                    <Check size={15} className="text-teal-500 stroke-[2.5] flex-shrink-0 mt-0.5" />
                                    <p className="text-[12px] text-gray-600 font-medium leading-relaxed">{rec}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default Reports;

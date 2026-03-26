import React from 'react';
import { MetricsBarChart, QualityRadarChart } from '../components/Charts';
import { TriangleAlert, CheckCircle2 } from 'lucide-react';

const QualityAnalysis = () => {

    // Chart configurations mimicking the exact layout
    const metricsData = {
        labels: ['Maintainability', 'Reusability', 'Understandability', 'Scalability'],
        datasets: [
            {
                data: [7.5, 6.8, 8.2, 6.5],
                backgroundColor: '#203D7A',
                borderRadius: 4,
            }
        ],
    };

    const radarData = {
        labels: ['Maintainability', 'Reusability', 'Understandability', 'Scalability'],
        datasets: [
            {
                label: 'Score',
                data: [7.5, 6.8, 8.2, 6.5],
                backgroundColor: 'rgba(32, 61, 122, 0.4)',
                borderColor: '#203D7A',
                pointBackgroundColor: '#203D7A',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#203D7A'
            }
        ]
    };

    // Card data
    const topCards = [
        { title: 'Maintainability', score: 7.5, color: 'bg-[#f59e0b]' },
        { title: 'Reusability', score: 6.8, color: 'bg-[#f59e0b]' },
        { title: 'Understandability', score: 8.2, color: 'bg-[#10b981]' },
        { title: 'Scalability', score: 6.5, color: 'bg-[#f59e0b]' }
    ];

    const attributeDetails = [
        {
            name: 'Maintainability',
            score: 7.5,
            icon: <TriangleAlert size={14} className="text-[#f59e0b] stroke-[2.5]" />,
            status: 'Good - Meets minimum standards',
            description: 'How easy it is to modify and maintain the codebase',
            classes: ['ShoppingCart', 'Order'],
            color: 'text-[#f59e0b]',
            bg: 'bg-yellow-50'
        },
        {
            name: 'Reusability',
            score: 6.8,
            icon: <TriangleAlert size={14} className="text-[#f59e0b] stroke-[2.5]" />,
            status: 'Good - Meets minimum standards',
            description: 'Extent to which code can be reused in other contexts',
            classes: ['Payment', 'User'],
            color: 'text-[#f59e0b]',
            bg: 'bg-yellow-50'
        },
        {
            name: 'Understandability',
            score: 8.2,
            icon: <CheckCircle2 size={14} className="text-[#10b981] stroke-[2.5]" />,
            status: 'Excellent - Exceeds quality standards',
            description: 'How easy it is to comprehend the design and code',
            classes: ['ShoppingCart'],
            color: 'text-[#10b981]',
            bg: 'bg-emerald-50'
        }
    ];

    return (
        <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-500 pt-10 font-sans">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">Quality Attribute Analysis</h1>
                <p className="text-[14px] text-gray-500 mt-1">Comprehensive quality metrics and visualizations</p>
            </div>

            {/* Top Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                {topCards.map((card, idx) => (
                    <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-[12px] font-bold text-gray-800 tracking-wide mb-6">{card.title}</h3>
                        <div className="mb-2">
                            <span className={`text-[18px] font-bold ${card.color.replace('bg-', 'text-')}`}>
                                {card.score}
                            </span>
                            <span className="text-[14px] font-medium text-gray-400"> / 10</span>
                        </div>
                        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full ${card.color} rounded-full`} style={{ width: `${card.score * 10}%` }}></div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Middle Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6 mb-6">

                {/* Bar Chart */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col">
                    <div className="mb-6">
                        <h2 className="text-[14px] font-bold text-gray-900">Quality Scores</h2>
                        <p className="text-[12px] text-gray-500 mt-1">Comparative view of all quality attributes</p>
                    </div>
                    <div className="flex-1 min-h-[240px] relative w-full pt-4">
                        <MetricsBarChart data={metricsData} />
                    </div>
                </div>

                {/* Radar Chart */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col items-center">
                    <div className="w-full mb-2">
                        <h2 className="text-[14px] font-bold text-gray-900">Quality Radar</h2>
                        <p className="text-[12px] text-gray-500 mt-1">Multi-dimensional quality view</p>
                    </div>
                    <div className="w-[300px] h-[300px] relative flex justify-center items-center">
                        <QualityRadarChart data={radarData} />
                    </div>
                </div>

            </div>

            {/* Bottom: Attribute Analysis List */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <div className="mb-6">
                    <h2 className="text-[14px] font-bold text-gray-900">Attribute Analysis</h2>
                    <p className="text-[12px] text-gray-500 mt-1">Detailed breakdown of each quality attribute</p>
                </div>

                <div className="flex flex-col gap-5">
                    {attributeDetails.map((attr, idx) => (
                        <div key={idx} className="border-b border-gray-100 last:border-0 pb-5 last:pb-0">

                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-[15px] font-bold text-gray-900">{attr.name}</h3>
                                <span className={`${attr.bg} ${attr.color} px-2 py-0.5 rounded text-[11px] font-bold border border-current opacity-80 backdrop-opacity-100`}>
                                    {attr.score} / 10
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-[1fr_200px] gap-8">

                                <div>
                                    <h4 className="text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Status</h4>
                                    <div className="flex items-center gap-1.5 mb-1.5">
                                        {attr.icon}
                                        <span className="text-[13px] font-semibold text-gray-800">{attr.status}</span>
                                    </div>
                                    <p className="text-[11px] text-gray-400 font-medium ml-[22px]">{attr.description}</p>
                                </div>

                                <div>
                                    <h4 className="text-[11px] font-bold text-gray-500 mb-2 uppercase tracking-wider">Affected Classes</h4>
                                    <div className="flex flex-wrap gap-1.5">
                                        {attr.classes.map((cls, classIdx) => (
                                            <span key={classIdx} className="px-2 py-1 bg-white border border-gray-200 rounded text-[10px] font-bold text-gray-600 shadow-sm">
                                                {cls}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default QualityAnalysis;

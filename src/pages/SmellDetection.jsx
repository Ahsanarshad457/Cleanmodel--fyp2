import React, { useState } from 'react';
import { Info, AlertCircle, AlertTriangle, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

const SmellDetection = () => {
    const [expandedId, setExpandedId] = useState(null);

    const smellsData = [
        {
            id: 1,
            name: 'God Class',
            severity: 'high',
            affected: 'ShoppingCart',
            description: 'Class has too many responsibilities and high complexity',
            metrics: [
                { label: 'CBO: 8', detail: '(high coupling)' },
                { label: 'WMC: 15', detail: '(high complexity)' },
                { label: 'Methods: 12', detail: '(too many methods)' }
            ],
            principle: {
                title: 'Single Responsibility Principle (SRP)',
                description: 'This design smell indicates a violation of SOLID principles and should be addressed through refactoring.'
            },
            affectedClasses: ['ShoppingCart']
        },
        {
            id: 2,
            name: 'Data Class',
            severity: 'medium',
            affected: 'Product',
            description: 'Class contains only data with minimal behavior',
            metrics: [
                { label: 'Methods: 2', detail: '(too few methods)' },
                { label: 'WMC: 4', detail: '(low complexity)' },
                { label: 'Public Fields: 8', detail: '(violates encapsulation)' }
            ],
            principle: {
                title: 'Encapsulation Principle',
                description: 'Classes should contain both data and the behavior that operates on that data.'
            },
            affectedClasses: ['Product']
        },
        {
            id: 3,
            name: 'High Coupling',
            severity: 'high',
            affected: 'Order',
            description: 'Class is tightly coupled to many other classes',
            metrics: [
                { label: 'CBO: 14', detail: '(extremely high coupling)' },
                { label: 'RFC: 45', detail: '(high response set)' }
            ],
            principle: {
                title: 'Dependency Inversion Principle (DIP)',
                description: 'High-level modules should not depend on low-level modules. Both should depend on abstractions.'
            },
            affectedClasses: ['Order', 'Payment', 'Inventory']
        },
        {
            id: 4,
            name: 'Low Cohesion',
            severity: 'medium',
            affected: 'Payment',
            description: 'Methods in class are not strongly related',
            metrics: [
                { label: 'LCOM: 0.85', detail: '(lack of cohesion)' },
                { label: 'Variables: 6', detail: '(disjoint usage)' }
            ],
            principle: {
                title: 'Single Responsibility Principle (SRP)',
                description: 'A class should have only one reason to change, meaning its methods should be cohesive.'
            },
            affectedClasses: ['Payment']
        },
        {
            id: 5,
            name: 'Feature Envy',
            severity: 'low',
            affected: 'User',
            description: 'Method is more interested in another class than its own',
            metrics: [
                { label: 'External Calls: 8', detail: '(high external reliance)' },
                { label: 'LCOM: 0.60', detail: '(moderate lack of cohesion)' }
            ],
            principle: {
                title: 'Information Expert',
                description: 'Place the responsibility onto the class that has the information needed to fulfill it.'
            },
            affectedClasses: ['User', 'UserProfile']
        }
    ];

    const getSeverityBadge = (severity) => {
        switch (severity) {
            case 'high':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100 text-[12px] font-semibold w-[75px] justify-center">
                        <AlertCircle size={12} strokeWidth={2.5} /> high
                    </span>
                );
            case 'medium':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-yellow-50 text-yellow-600 border border-yellow-100 text-[12px] font-semibold w-[85px] justify-center">
                        <AlertTriangle size={12} strokeWidth={2.5} /> medium
                    </span>
                );
            case 'low':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-blue-50 text-blue-500 border border-blue-100 text-[12px] font-semibold w-[70px] justify-center">
                        <Info size={12} strokeWidth={2.5} /> low
                    </span>
                );
            default:
                return null;
        }
    };

    const toggleExpand = (id) => {
        if (expandedId === id) setExpandedId(null);
        else setExpandedId(id);
    };

    const SmellItem = ({ smell }) => {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all">
                <div
                    className="p-6 flex items-start justify-between cursor-pointer"
                    onClick={() => toggleExpand(smell.id)}
                >
                    <div className="flex-1">
                        <div className="flex items-center gap-4 mb-3">
                            <h3 className="text-[16px] font-bold text-gray-900">{smell.name}</h3>
                            {getSeverityBadge(smell.severity)}
                        </div>

                        <p className="text-[14px] text-gray-600 mb-2">
                            <span className="font-medium text-gray-500">Affected: </span>
                            <span className="font-bold text-gray-800">{smell.affected}</span>
                        </p>

                        <p className="text-[13px] text-gray-500">{smell.description}</p>
                    </div>

                    <div className="pt-2">
                        {expandedId === smell.id
                            ? <ChevronUp size={20} className="text-gray-400" />
                            : <ChevronDown size={20} className="text-gray-400" />
                        }
                    </div>
                </div>

                {/* Expandable Details Area */}
                {expandedId === smell.id && (
                    <div className="px-6 pb-6 pt-0">
                        <div className="border-t border-gray-100 pt-5 mt-2 grid grid-cols-1 md:grid-cols-2 gap-10">

                            {/* Left side: Metric Evidence */}
                            <div>
                                <h4 className="text-[12px] font-bold text-gray-900 mb-3 ml-1">Metric Evidence</h4>
                                <div className="flex flex-col gap-2.5">
                                    {smell.metrics?.map((m, i) => (
                                        <div key={i} className="flex items-center gap-2 text-[13px] text-gray-600">
                                            <AlertTriangle size={15} className="text-[#f59e0b] stroke-[2]" />
                                            <span className="font-medium text-gray-700">{m.label}</span>
                                            <span className="text-gray-500">{m.detail}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right side: Violated Principle */}
                            <div className="flex flex-col gap-5">
                                <div>
                                    <h4 className="text-[12px] font-bold text-gray-900 mb-2 ml-1">Violated Principle</h4>
                                    <div className="bg-red-50/50 border border-red-100 rounded-xl p-4">
                                        <h5 className="text-[13px] font-semibold text-red-900 mb-1.5">{smell.principle?.title}</h5>
                                        <p className="text-[12px] text-red-700/80 leading-relaxed font-medium">{smell.principle?.description}</p>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-[12px] font-bold text-gray-900 mb-2.5 ml-1">Affected Classes</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {smell.affectedClasses?.map((cls, i) => (
                                            <span key={i} className="px-3 py-1.5 bg-white border border-gray-200 rounded-md text-[12px] font-medium text-gray-800 shadow-sm cursor-default hover:bg-gray-50 transition-colors">
                                                {cls}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-500 pt-10 font-sans">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">Design Smell Detection</h1>
                <p className="text-[14px] text-gray-500 mt-1">Identified design issues and violated SOLID principles</p>
            </div>

            {/* Top Value Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

                {/* Card 1 */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <h3 className="text-[13px] font-medium text-gray-500 tracking-wide">Total Smells</h3>
                        <Info size={18} className="text-gray-400" />
                    </div>
                    <div className="mt-4">
                        <h2 className="text-[24px] font-bold text-gray-900 leading-tight">5</h2>
                        <p className="text-[12px] text-gray-400 font-medium mt-1">Detected issues</p>
                    </div>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between border-l-4 border-l-red-500">
                    <div className="flex justify-between items-start">
                        <h3 className="text-[13px] font-medium text-gray-500 tracking-wide">High Severity</h3>
                        <AlertCircle size={18} className="text-red-500" />
                    </div>
                    <div className="mt-4">
                        <h2 className="text-[24px] font-bold text-gray-900 leading-tight">2</h2>
                        <p className="text-[12px] text-gray-400 font-medium mt-1">Critical issues</p>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between border-l-4 border-l-yellow-400">
                    <div className="flex justify-between items-start">
                        <h3 className="text-[13px] font-medium text-gray-500 tracking-wide">Affected Classes</h3>
                        <AlertTriangle size={18} className="text-yellow-500" />
                    </div>
                    <div className="mt-4">
                        <h2 className="text-[24px] font-bold text-gray-900 leading-tight">5</h2>
                        <p className="text-[12px] text-gray-400 font-medium mt-1">Need refactoring</p>
                    </div>
                </div>

            </div>

            {/* Accordion / List Area */}
            <div className="flex flex-col gap-4">
                {smellsData.map((smell) => (
                    <SmellItem key={smell.id} smell={smell} />
                ))}
            </div>

        </div>
    );
};

export default SmellDetection;

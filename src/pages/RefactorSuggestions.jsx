import React, { useState } from 'react';
import { Lightbulb, ArrowRight, CheckCircle2 } from 'lucide-react';

const RefactorSuggestions = () => {
    const [completed, setCompleted] = useState({});

    const toggleComplete = (id) => {
        setCompleted(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const suggestions = [
        {
            id: 1,
            title: 'Extract Responsibilities',
            smell: 'God Class',
            target: 'ShoppingCart',
            why: 'ShoppingCart has too many responsibilities (adding items, calculating prices, managing checkout)',
            metric: 'CBO: 8, WMC: 15 (exceeds threshold)',
            steps: [
                'Create CartItemsManager class for items management',
                'Create PriceCalculator class for price calculations',
                'Create CheckoutService class for checkout process',
                'Move corresponding methods to new classes'
            ]
        },
        {
            id: 2,
            title: 'Add Business Logic',
            smell: 'Data Class',
            target: 'Product',
            why: 'Product class only contains data without behavior',
            metric: 'Only getters/setters, LCOM: 0.25',
            steps: [
                'Add validatePrice() method for price validation',
                'Add applyDiscount() method for discount logic',
                'Add isAvailable() method for availability check',
                'Encapsulate data manipulation within the class'
            ]
        },
        {
            id: 3,
            title: 'Introduce Interfaces',
            smell: 'High Coupling',
            target: 'Order',
            why: 'Order class directly depends on too many concrete classes',
            metric: 'CBO: 6, depends on 6 different classes',
            steps: [
                'Create PaymentProcessor interface',
                'Create ShippingService interface',
                'Depend on abstractions instead of concrete classes',
                'Use dependency injection for loose coupling'
            ]
        }
    ];

    return (
        <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-500 pt-10 font-sans">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">Refactoring Suggestions</h1>
                <p className="text-[14px] text-gray-500 mt-1">Step-by-step guidance to improve your design</p>
            </div>

            {/* Suggestions List */}
            <div className="flex flex-col gap-6">
                {suggestions.map((s) => {
                    const isDone = completed[s.id];
                    return (
                        <div
                            key={s.id}
                            className={`bg-white rounded-2xl shadow-sm border overflow-hidden transition-all duration-300 ${isDone ? 'border-teal-500/50 ring-1 ring-teal-500/10' : 'border-gray-100'}`}
                        >
                            <div className={`p-8 ${isDone ? 'opacity-70' : ''}`}>

                                {/* Card Header */}
                                <div className="flex flex-col mb-8">
                                    <div className="flex items-center gap-2 mb-2.5">
                                        <Lightbulb className={isDone ? 'text-teal-500' : 'text-yellow-500 fill-yellow-100'} size={18} strokeWidth={2.5} />
                                        <h2 className="text-[16px] font-bold text-gray-900">{s.title}</h2>
                                    </div>
                                    <div className="flex items-center gap-2.5 text-[12px] ml-[26px]">
                                        <span className="px-2 py-0.5 bg-gray-50 text-gray-600 rounded border border-gray-200 font-semibold">{s.smell}</span>
                                        <ArrowRight size={14} className="text-gray-400" />
                                        <span className="font-bold text-gray-800">{s.target}</span>
                                    </div>
                                </div>

                                {/* Content Grid */}
                                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-x-12 gap-y-8">

                                    {/* Left Column (Why & Metric) */}
                                    <div className="flex flex-col gap-5">
                                        <div>
                                            <h4 className="text-[13px] font-bold text-gray-900 mb-2">Why This Refactor?</h4>
                                            <div className="bg-[#f0f7ff] border border-blue-100 text-blue-800 text-[13px] px-4 py-3 rounded-lg font-medium">
                                                {s.why}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-[13px] font-bold text-gray-900 mb-2">Which Metric Caused This?</h4>
                                            <div className="bg-[#f8fafc] border border-gray-100 text-gray-600 text-[13px] px-4 py-3 rounded-lg font-medium">
                                                {s.metric}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Column (Steps) */}
                                    <div>
                                        <h4 className="text-[13px] font-bold text-gray-900 mb-3">Step-by-Step Actions</h4>
                                        <div className="flex flex-col gap-3.5 mt-2">
                                            {s.steps.map((step, idx) => (
                                                <div key={idx} className="flex items-start gap-3">
                                                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[11px] mt-0.5 ${isDone ? 'bg-teal-600' : 'bg-[#203D7A]'} text-white`}>
                                                        {idx + 1}
                                                    </div>
                                                    <span className="text-[13px] text-gray-700 font-medium pt-0.5 leading-relaxed">{step}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                            </div>

                            {/* Mark as Complete Button */}
                            <button
                                onClick={() => toggleComplete(s.id)}
                                className={`w-full py-3 flex items-center justify-center gap-2 text-[13px] font-bold transition-colors ${isDone
                                        ? 'bg-gray-100 text-teal-600 hover:bg-gray-200'
                                        : 'bg-[#14b8a6] hover:bg-[#0f766e] text-white'
                                    }`}
                            >
                                <CheckCircle2 size={16} strokeWidth={isDone ? 2.5 : 2} />
                                {isDone ? 'Completed' : 'Mark as Complete'}
                            </button>
                        </div>
                    );
                })}
            </div>

        </div>
    );
};

export default RefactorSuggestions;

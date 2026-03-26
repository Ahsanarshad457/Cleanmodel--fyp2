import React, { useState } from 'react';
import { Copy, CheckCircle2, Circle, Check, Sparkles } from 'lucide-react';

const AIPrompt = () => {
    const [copied, setCopied] = useState(false);
    const [outputFormat, setOutputFormat] = useState('PlantUML');

    const promptText = `# UML Refactoring Request

## Current Design Issues
### Detected Design Smells:
1. **"God Class"** in ShoppingCart
   - CBO: 8 (High Coupling)
   - WMC: 15 (High Complexity)
   - Too many responsibilities

2. **"Data Class"** in Product
   - Only getter/setter methods
   - Lack of business logic

3. **"High Coupling"** in Order
   - Depends on 6 different classes
   - Violates Dependency Inversion Principle

## Refactoring Instructions
1. Extract responsibilities from ShoppingCart into:
   - CartItemManager
   - PriceCalculator
   - CheckoutService

2. Add business logic to Product class:
   - Price validation
   - Discount application
   - Availability checking

3. Introduce Interfaces for Order class:
   - IPaymentProcessor
   - IShippingService
   - Use dependency injection

## Quality Attributes to Improve
- **Maintainability**: Currently 7.5/10, target 8.5/10
- **Reusability**: Currently 6.0/10, target 8.0/10
- **Scalability**: Currently 6.5/10, target 8.0/10

## Output Format
Please provide the refactored UML diagram in ${outputFormat} format with:
- Clear class separation
- Well-defined interfaces
- Reduced coupling
- Improved cohesion`;

    const handleCopy = () => {
        navigator.clipboard.writeText(promptText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-500 pt-10 font-sans">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">AI Prompt Generator</h1>
                <p className="text-[14px] text-gray-500 mt-1">Auto-generated prompts for AI-assisted refactoring</p>
            </div>

            <div className="flex flex-col xl:flex-row gap-6">

                {/* Left Column: Prompt Area */}
                <div className="flex-[2] bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h2 className="text-[16px] font-bold text-gray-900">Generated Prompt</h2>
                            <p className="text-[14px] text-gray-500 mt-1">Ready to use with GPT, Claude, or Gemini</p>
                        </div>
                        <button
                            onClick={handleCopy}
                            className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-[13px] font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                            {copied ? 'Copied!' : 'Copy Prompt'}
                        </button>
                    </div>

                    <div className="flex-1 bg-[#f8fafc] border border-gray-100 rounded-xl p-6 overflow-auto">
                        <pre className="text-[13px] text-gray-700 font-mono whitespace-pre-wrap leading-relaxed">
                            {promptText}
                        </pre>
                    </div>
                </div>

                {/* Right Column: Settings */}
                <div className="flex-[1] flex flex-col gap-6">

                    {/* Output Format Options */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-[16px] font-bold text-gray-900 mb-1">Output Format</h2>
                        <p className="text-[13px] text-gray-500 mb-5">Choose your preferred format</p>

                        <div className="flex flex-col gap-3">
                            {['PlantUML', 'Mermaid', 'UML Class Diagram'].map((format) => (
                                <div
                                    key={format}
                                    onClick={() => setOutputFormat(format)}
                                    className="flex items-center gap-3 p-3.5 border border-gray-100 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex items-center justify-center w-5 h-5 rounded-full border border-gray-300">
                                        {outputFormat === format && <div className="w-2.5 h-2.5 rounded-full bg-[#203D7A]" />}
                                    </div>
                                    <span className="text-[14px] font-medium text-gray-800">{format}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Included Sections */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-[16px] font-bold text-gray-900 mb-5">Included Sections</h2>

                        <div className="flex flex-col gap-3.5">
                            {[
                                'Detected smells',
                                'Refactoring instructions',
                                'Quality attributes',
                                'Output format'
                            ].map((section, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0" />
                                    <span className="text-[14px] font-medium text-gray-700">{section}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* AI Ready Banner */}
                    <div className="bg-gradient-to-r from-[#203D7A] to-[#148983] rounded-2xl shadow-md p-6 relative overflow-hidden">
                        <div className="flex items-center gap-2 mb-3">
                            <Sparkles size={20} className="text-white" />
                            <h3 className="text-[16px] font-bold text-white">AI Ready</h3>
                        </div>
                        <p className="text-[13px] text-white/90 leading-relaxed font-light">
                            This prompt is optimized for AI models and includes all necessary context for accurate refactoring suggestions.
                        </p>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default AIPrompt;

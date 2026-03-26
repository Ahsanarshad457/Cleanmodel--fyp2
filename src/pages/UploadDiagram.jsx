import React, { useState } from 'react';
import { Upload, FileCode, Image as ImageIcon, AlertCircle } from 'lucide-react';

const UploadDiagram = () => {
    const [file, setFile] = useState(null);
    const [isDragOver, setIsDragOver] = useState(false);

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    return (
        <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-500 pt-10 font-sans">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">Upload & Parse UML</h1>
                <p className="text-[14px] text-gray-500 mt-1">Upload your UML diagram to begin analysis</p>
            </div>

            <div className="flex flex-col xl:flex-row gap-6">

                {/* Left Column: Upload Area */}
                <div className="flex-[2] bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col">
                    <div className="mb-6">
                        <h2 className="text-[16px] font-bold text-gray-900">Upload UML Diagram</h2>
                        <p className="text-[14px] text-gray-500 mt-1">Support for PlantUML, Mermaid, PNG, and JPG formats</p>
                    </div>

                    <div
                        className={`flex-1 min-h-[300px] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition-all ${isDragOver ? 'border-[#203D7A] bg-[#203D7A]/5' : 'border-gray-200 bg-gray-50/50 hover:bg-gray-50'
                            }`}
                        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                        onDragLeave={() => setIsDragOver(false)}
                        onDrop={handleDrop}
                    >
                        <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            accept=".puml,.plantuml,.mmd,.mermaid,.png,.jpg,.jpeg"
                            onChange={handleChange}
                        />
                        <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center w-full h-full justify-center">
                            <Upload size={40} className="text-gray-400 mb-4 stroke-[1.5]" />
                            <p className="text-[16px] font-semibold text-gray-900">
                                Drag & drop your UML file here
                            </p>
                            <p className="text-[14px] text-gray-400 mt-1 mb-6">
                                or click to browse
                            </p>

                            <div
                                className="bg-[#203D7A] text-white text-[14px] font-medium px-6 py-2.5 rounded-lg hover:bg-[#1a2856] transition-colors shadow-sm"
                            >
                                {file ? file.name : 'Select File'}
                            </div>
                        </label>
                    </div>
                </div>

                {/* Right Column: Information Cards */}
                <div className="flex-[1] flex flex-col gap-6">

                    {/* Supported Formats Card */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                        <h2 className="text-[16px] font-bold text-gray-900 mb-6">Supported Formats</h2>

                        <div className="flex flex-col gap-5">
                            <div className="flex items-start gap-4">
                                <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center flex-shrink-0">
                                    <FileCode size={20} />
                                </div>
                                <div>
                                    <h3 className="text-[14px] font-semibold text-gray-900 leading-none">PlantUML</h3>
                                    <p className="text-[12px] text-gray-500 mt-1.5 leading-none">.puml, .plantuml</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center flex-shrink-0">
                                    <FileCode size={20} />
                                </div>
                                <div>
                                    <h3 className="text-[14px] font-semibold text-gray-900 leading-none">Mermaid</h3>
                                    <p className="text-[12px] text-gray-500 mt-1.5 leading-none">.mmd, .mermaid</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="h-10 w-10 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center flex-shrink-0">
                                    <ImageIcon size={20} />
                                </div>
                                <div>
                                    <h3 className="text-[14px] font-semibold text-gray-900 leading-none">Images</h3>
                                    <p className="text-[12px] text-gray-500 mt-1.5 leading-none">.png, .jpg, .jpeg</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Error States Card */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                        <h2 className="text-[16px] font-bold text-gray-900 mb-6">Error States</h2>

                        <div className="flex flex-col gap-4">
                            <div className="bg-red-50/50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                                <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                                <div>
                                    <h4 className="text-[13px] font-bold text-red-800 leading-none">Invalid Format</h4>
                                    <p className="text-[12px] text-red-600 mt-1.5 leading-none">File type not supported</p>
                                </div>
                            </div>

                            <div className="bg-yellow-50/50 border border-yellow-200/80 rounded-xl p-4 flex items-start gap-3">
                                <AlertCircle size={16} className="text-yellow-600 mt-0.5 flex-shrink-0" />
                                <div>
                                    <h4 className="text-[13px] font-bold text-yellow-800 leading-none">Parsing Failed</h4>
                                    <p className="text-[12px] text-yellow-700 mt-1.5 leading-none">Check syntax errors</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default UploadDiagram;

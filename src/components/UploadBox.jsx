import React, { useState } from 'react';
import { UploadCloud, File, CheckCircle } from 'lucide-react';

const UploadBox = () => {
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
        <div className="w-full max-w-2xl mx-auto">
            <div
                className={`border-2 border-dashed rounded-xl p-10 text-center transition-all ${isDragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100 hover:border-gray-400'
                    }`}
                onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    accept=".xml,.xmi,.uml"
                    onChange={handleChange}
                />
                <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center justify-center space-y-4">
                    <div className={`p-4 rounded-full ${file ? 'bg-green-100' : 'bg-blue-100'}`}>
                        {file ? <CheckCircle className="text-green-600" size={32} /> : <UploadCloud className="text-blue-600" size={32} />}
                    </div>
                    <div>
                        <p className="text-lg font-semibold text-gray-800">
                            {file ? 'File Selected' : 'Drag & Drop your UML Diagram here'}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                            {file ? file.name : 'or click to browse from your computer'}
                        </p>
                    </div>
                    <div className="text-xs text-gray-400 mt-4">
                        Supported formats: XML, XMI, UML (max 10MB)
                    </div>
                </label>
            </div>

            <div className="mt-8 flex justify-center">
                <button
                    className={`px-6 py-3 rounded-lg font-medium text-white shadow-md transition-all ${file ? 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg' : 'bg-gray-400 cursor-not-allowed'
                        }`}
                    disabled={!file}
                >
                    Analyze Diagram
                </button>
            </div>
        </div>
    );
};

export default UploadBox;

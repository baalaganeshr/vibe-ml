import React, { useRef } from 'react';

const UploadCloudIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <path d="M12 12v9" /><path d="m16 16-4-4-4 4" />
    </svg>
);

interface FileUploadPromptProps {
  onFileUpload: (file: File) => void;
}

const FileUploadPrompt: React.FC<FileUploadPromptProps> = ({ onFileUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'text/csv' || file.name.toLowerCase().endsWith('.csv'))) {
      onFileUpload(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileUpload(file);
    }
    e.target.value = ''; // Reset input
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-4 text-center animate-fade-in">
        <div
            className="border-2 border-dashed border-slate-700 hover:border-blue-500/50 hover:bg-white/5 transition-all duration-300 rounded-2xl p-8 sm:p-12 w-full max-w-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            role="button"
            tabIndex={0}
            aria-label="Upload dataset. Drag and drop or click to select a CSV file."
        >
            <div className="w-16 h-16 mb-6 flex items-center justify-center mx-auto text-slate-500">
                <UploadCloudIcon />
            </div>
            <h2 className="text-white text-xl sm:text-2xl font-semibold mb-2">Upload your dataset</h2>
            <p className="text-slate-500 text-sm sm:text-base text-center max-w-md mx-auto">
                Drag and drop or click to select a CSV file to get started.
            </p>
        </div>
        <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept=".csv"
            onChange={handleFileChange}
        />
    </div>
  );
};

export default FileUploadPrompt;
import React from 'react';

const UploadCloudIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <path d="M12 12v9" /><path d="m16 16-4-4-4 4" />
    </svg>
);

const FileUploadPrompt: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-4 text-center animate-fade-in">
        <div className="group border-2 border-dashed border-zinc-800 hover:border-indigo-500/30 hover:bg-zinc-900/30 transition-all duration-500 rounded-3xl p-10 sm:p-16 w-full max-w-lg flex flex-col items-center">
            <div className="w-20 h-20 mb-8 flex items-center justify-center rounded-2xl bg-zinc-900 shadow-inner ring-1 ring-white/5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                <UploadCloudIcon className="w-10 h-10 text-zinc-500 group-hover:text-indigo-400 transition-colors duration-300" />
            </div>
            <h2 className="text-zinc-200 text-xl sm:text-2xl font-semibold mb-3 tracking-tight">No Dataset Loaded</h2>
            <p className="text-zinc-500 text-sm sm:text-base text-center max-w-xs mx-auto leading-relaxed">
                Upload a CSV file using the attachment button in the chat to begin your analysis.
            </p>
        </div>
    </div>
  );
};

export default FileUploadPrompt;
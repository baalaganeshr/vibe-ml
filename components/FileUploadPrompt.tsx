import React from 'react';

const UploadCloudIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <path d="M12 12v9" /><path d="m16 16-4-4-4 4" />
    </svg>
);

const FileUploadPrompt: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-6 pt-24 animate-fade-in">
        <div className="group relative flex flex-col items-center justify-center w-full max-w-lg p-12 border-2 border-dashed border-zinc-800 hover:border-indigo-500/30 hover:bg-zinc-900/20 rounded-3xl transition-all duration-300">
            <div className="w-16 h-16 mb-6 flex items-center justify-center mx-auto bg-zinc-900 rounded-2xl border border-white/5 shadow-lg group-hover:scale-110 group-hover:border-indigo-500/20 transition-all duration-300">
                <UploadCloudIcon className="w-8 h-8 text-zinc-500 group-hover:text-indigo-400 transition-colors" />
            </div>
            <h2 className="text-zinc-100 text-xl font-bold mb-2 tracking-tight">Upload Dataset</h2>
            <p className="text-zinc-500 text-sm text-center max-w-xs leading-relaxed group-hover:text-zinc-400 transition-colors">
                Select a CSV file to get started with your analysis.
            </p>
        </div>
    </div>
  );
};

export default FileUploadPrompt;

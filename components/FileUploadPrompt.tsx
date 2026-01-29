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
        <div className="group border-2 border-dashed border-neutral-800 hover:border-indigo-500/30 hover:bg-neutral-900/30 transition-all duration-300 rounded-3xl p-8 sm:p-12 w-full max-w-lg flex flex-col items-center">
            <div className="w-20 h-20 mb-6 flex items-center justify-center rounded-2xl bg-neutral-900 ring-1 ring-white/5 group-hover:scale-110 transition-transform duration-300">
                <UploadCloudIcon className="w-10 h-10 text-neutral-500 group-hover:text-indigo-400 transition-colors" />
            </div>
            <h2 className="text-zinc-100 text-xl sm:text-2xl font-semibold mb-3 tracking-tight">Upload your dataset</h2>
            <p className="text-neutral-500 text-sm sm:text-base text-center max-w-md mx-auto leading-relaxed">
                Start by uploading a CSV file in the chat panel to begin your analysis.
            </p>
        </div>
    </div>
  );
};

export default FileUploadPrompt;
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
        <div className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 hover:border-white/10 hover:bg-zinc-900/80 transition-all duration-300 rounded-2xl p-8 sm:p-12 w-full max-w-lg group cursor-default">
            <div className="w-16 h-16 mb-6 flex items-center justify-center mx-auto text-indigo-400 group-hover:scale-110 group-hover:text-indigo-300 transition-transform duration-300">
                <UploadCloudIcon />
            </div>
            <h2 className="text-slate-200 text-xl sm:text-2xl font-semibold mb-3 tracking-tight">Upload your dataset</h2>
            <p className="text-slate-400 text-sm sm:text-base text-center max-w-md mx-auto leading-relaxed">
                Use the attachment icon in the chat input below to select a CSV file and get started.
            </p>
        </div>
    </div>
  );
};

export default FileUploadPrompt;
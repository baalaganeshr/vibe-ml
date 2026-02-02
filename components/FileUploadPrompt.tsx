import React from 'react';

const UploadCloudIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <path d="M12 12v9" /><path d="m16 16-4-4-4 4" />
    </svg>
);

const FileUploadPrompt: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full text-center animate-fade-in">
        <div className="border-2 border-dashed border-slate-800 bg-slate-900/20 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all duration-300 rounded-3xl p-10 sm:p-16 w-full max-w-xl group cursor-pointer">
            <div className="w-20 h-20 mb-8 flex items-center justify-center mx-auto text-slate-600 group-hover:text-indigo-400 group-hover:scale-110 transition-all duration-300 bg-slate-800/50 rounded-2xl group-hover:bg-indigo-500/10">
                <UploadCloudIcon width="40" height="40" strokeWidth="1.5" />
            </div>
            <h2 className="text-slate-200 text-2xl sm:text-3xl font-bold mb-3 tracking-tight group-hover:text-white transition-colors">Upload Dataset</h2>
            <p className="text-slate-500 text-base sm:text-lg text-center max-w-md mx-auto group-hover:text-slate-400 transition-colors">
                Drag and drop your CSV file here,<br/>or click to browse.
            </p>
        </div>
    </div>
  );
};

export default FileUploadPrompt;

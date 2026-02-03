import React from 'react';

const UploadCloudIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <path d="M12 12v9" /><path d="m16 16-4-4-4 4" />
    </svg>
);

const FileUploadPrompt: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-6 text-center animate-fade-in">
        <div className="group border-2 border-dashed border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all duration-300 rounded-3xl p-12 w-full max-w-lg cursor-pointer">
            <div className="w-20 h-20 mb-6 flex items-center justify-center mx-auto text-slate-500 bg-white/5 rounded-full group-hover:scale-110 group-hover:text-indigo-400 group-hover:bg-indigo-500/10 transition-all duration-300">
                <UploadCloudIcon />
            </div>
            <h2 className="text-white text-2xl font-bold mb-3 tracking-tight">Upload your dataset</h2>
            <p className="text-slate-400 text-base text-center max-w-md mx-auto leading-relaxed">
                Drag and drop your CSV file here, or click the attachment icon in the chat to get started.
            </p>
        </div>
    </div>
  );
};

export default FileUploadPrompt;

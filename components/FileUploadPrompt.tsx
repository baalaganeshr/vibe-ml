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
        <div className="border-2 border-dashed border-slate-700 transition-colors duration-300 rounded-2xl p-8 sm:p-12 w-full max-w-lg cursor-pointer hover:border-blue-500/50 hover:bg-slate-800/50 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 focus-within:ring-offset-black relative">
            <button
              type="button"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer focus:outline-none"
              aria-label="Upload your dataset"
              onClick={() => {
                // Find the nearest input[type=file] and click it
                const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
                if (fileInput) fileInput.click();
              }}
            />
            <div className="w-16 h-16 mb-6 flex items-center justify-center mx-auto text-slate-500">
                <UploadCloudIcon />
            </div>
            <h2 className="text-white text-xl sm:text-2xl font-semibold mb-2">Upload your dataset</h2>
            <p className="text-slate-500 text-sm sm:text-base text-center max-w-md mx-auto">
                Drag and drop or click to select a CSV file to get started.
            </p>
        </div>
    </div>
  );
};

export default FileUploadPrompt;
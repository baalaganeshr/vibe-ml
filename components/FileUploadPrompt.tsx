import React, { useState, useRef, useCallback } from 'react';
import FileUploadModal from './FileUploadModal';

interface FileUploadPromptProps {
  onFileUpload: (file: File) => void;
}

const UploadCloudIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <path d="M12 12v9" /><path d="m16 16-4-4-4 4" />
    </svg>
);

const MAX_FILE_SIZE_MB = 10;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const ACCEPTED_MIME_TYPES = ['text/csv', 'application/vnd.ms-excel', 'application/csv'];

const FileUploadPrompt: React.FC<FileUploadPromptProps> = ({ onFileUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [fileToUpload, setFileToUpload] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): string | null => {
    const fileExtension = file.name.split('.').pop()?.toLowerCase();

    // Check 1: File type and extension
    if (!ACCEPTED_MIME_TYPES.includes(file.type) && fileExtension !== 'csv') {
      return `Invalid file type: .${fileExtension || 'unknown'}. Please select a CSV file.`;
    }
    // Check 2: File size
    if (file.size > MAX_FILE_SIZE_BYTES) {
      const fileSize = (file.size / 1024 / 1024).toFixed(1);
      return `File is too large (${fileSize} MB). Please select a file under ${MAX_FILE_SIZE_MB}MB.`;
    }

    return null;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const error = validateFile(file);
      setUploadError(error);
      setFileToUpload(file);
    }
    e.target.value = ''; // Reset file input
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      const error = validateFile(file);
      setUploadError(error);
      setFileToUpload(file);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  const handleUploadComplete = (uploadedFile: File) => {
    onFileUpload(uploadedFile);
    setFileToUpload(null);
    setUploadError(null);
  };

  const handleCloseModal = () => {
    setFileToUpload(null);
    setUploadError(null);
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center h-full w-full p-4 text-center animate-fade-in">
          <div
            className={`border-2 border-dashed transition-all duration-300 rounded-2xl p-8 sm:p-12 w-full max-w-lg cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b] ${
              isDragging
                ? 'border-blue-500 bg-blue-500/10 scale-[1.02]'
                : 'border-slate-700 hover:border-blue-500/50 hover:bg-slate-800/30'
            }`}
            onClick={handleClick}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            role="button"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            aria-label="Upload dataset via drag and drop or click to select"
          >
              <div className={`w-16 h-16 mb-6 flex items-center justify-center mx-auto transition-colors duration-300 ${isDragging ? 'text-blue-400' : 'text-slate-500'}`}>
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
            onChange={handleFileChange}
            className="hidden"
            accept=".csv"
            aria-hidden="true"
          />
      </div>

      <FileUploadModal
        isOpen={!!fileToUpload}
        onClose={handleCloseModal}
        file={fileToUpload}
        onUploadComplete={handleUploadComplete}
        validationError={uploadError}
      />
    </>
  );
};

export default FileUploadPrompt;


import React, { useState, useRef, useEffect } from 'react';
import FileUploadModal from './FileUploadModal';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  onFileUpload: (file: File) => void;
  isStreaming: boolean;
  hasDataset: boolean;
}

const MAX_FILE_SIZE_MB = 10;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const ACCEPTED_MIME_TYPES = ['text/csv', 'application/vnd.ms-excel', 'application/csv'];

const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  onFileUpload,
  isStreaming,
  hasDataset,
}) => {
  const [text, setText] = useState('');
  const [fileToUpload, setFileToUpload] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const maxHeight = 128; // 8rem
      textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
    }
  }, [text]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isStreaming) {
      onSendMessage(text);
      setText('');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fileExtension = file.name.split('.').pop()?.toLowerCase();

      // Check 1: File type and extension
      if (!ACCEPTED_MIME_TYPES.includes(file.type) && fileExtension !== 'csv') {
        setUploadError(`Invalid file type: .${fileExtension || 'unknown'}. Please select a CSV file.`);
      } 
      // Check 2: File size
      else if (file.size > MAX_FILE_SIZE_BYTES) {
        const fileSize = (file.size / 1024 / 1024).toFixed(1);
        setUploadError(`File is too large (${fileSize} MB). Please select a file under ${MAX_FILE_SIZE_MB}MB.`);
      } 
      // All checks passed
      else {
        setUploadError(null);
      }
      setFileToUpload(file);
    }
    e.target.value = ''; // Reset file input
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

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="relative group/input">
      <form
        onSubmit={handleSubmit}
        className="bg-[#141414] rounded-2xl p-2 pl-4 flex items-end gap-3 border border-white/10 shadow-2xl shadow-black/50 focus-within:ring-1 focus-within:ring-indigo-500/50 focus-within:border-indigo-500/50 transition-all duration-300"
      >
        <button
          type="button"
          onClick={handleUploadClick}
          disabled={isStreaming}
          className="pb-2.5 w-8 h-8 flex-shrink-0 flex items-center justify-center text-slate-400 hover:text-indigo-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed outline-none"
          aria-label="Attach file"
          title="Upload CSV"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform rotate-45"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.59a2 2 0 0 1-2.83-2.83l.79-.79"></path></svg>
        </button>

        <textarea
          ref={textareaRef}
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder={
            hasDataset 
              ? "Ask questions about your data..."
              : "Describe your goal or upload data..."
          }
          className="flex-1 resize-none bg-transparent text-sm sm:text-base text-white placeholder:text-slate-500 focus:outline-none max-h-32 py-3"
          rows={1}
          disabled={isStreaming}
        />

        <button
          type="submit"
          disabled={!text.trim() || isStreaming}
          className={`
            w-10 h-10 flex-shrink-0 rounded-xl flex items-center justify-center
            transition-all duration-200 transform
            ${!text.trim() || isStreaming
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-50'
                : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/20 hover:scale-105 active:scale-95'
            }
          `}
          aria-label="Send message"
        >
            {isStreaming ? (
                <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="translate-x-0.5"><path d="m22 2-7 20-4-9-9-4Z" /></svg>
            )}
        </button>
      </form>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".csv"
      />
       <FileUploadModal
        isOpen={!!fileToUpload}
        onClose={handleCloseModal}
        file={fileToUpload}
        onUploadComplete={handleUploadComplete}
        validationError={uploadError}
      />
    </div>
  );
};

export default ChatInput;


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
      const maxHeight = 120; // Max height constraint
      textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
    }
  }, [text]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isStreaming) {
      onSendMessage(text);
      setText('');
      // Reset height
      if (textareaRef.current) textareaRef.current.style.height = 'auto';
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e);
      }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="relative flex items-end gap-2 p-2 bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-[26px] shadow-2xl shadow-black/50 ring-1 ring-white/5 transition-all duration-200 focus-within:ring-indigo-500/50 focus-within:border-indigo-500/50"
      >
        <button
          type="button"
          onClick={handleUploadClick}
          disabled={isStreaming}
          className="w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center text-zinc-400 hover:text-indigo-400 hover:bg-white/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Attach file"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.59a2 2 0 0 1-2.83-2.83l.79-.79"></path></svg>
        </button>

        <div className="flex-1 py-2.5 min-h-[44px]">
             <textarea
              ref={textareaRef}
              value={text}
              onChange={e => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                hasDataset
                  ? "Ask about your data (e.g., 'Predict churn')"
                  : "Describe your goal or upload a CSV..."
              }
              className="w-full resize-none bg-transparent text-[15px] leading-relaxed text-zinc-200 placeholder:text-zinc-500 focus:outline-none max-h-32"
              rows={1}
              disabled={isStreaming}
              style={{ overflow: 'hidden' }}
            />
        </div>

        <button
          type="submit"
          disabled={!text.trim() || isStreaming}
          className={`w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-200 ${(!text.trim() || isStreaming) ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 hover:scale-105 active:scale-95'}`}
          aria-label="Send message"
        >
            {isStreaming ? (
                 <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ml-0.5"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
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

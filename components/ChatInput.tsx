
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
      const maxHeight = 200;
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

      if (!ACCEPTED_MIME_TYPES.includes(file.type) && fileExtension !== 'csv') {
        setUploadError(`Invalid file type: .${fileExtension || 'unknown'}. Please select a CSV file.`);
      } 
      else if (file.size > MAX_FILE_SIZE_BYTES) {
        const fileSize = (file.size / 1024 / 1024).toFixed(1);
        setUploadError(`File is too large (${fileSize} MB). Please select a file under ${MAX_FILE_SIZE_MB}MB.`);
      } 
      else {
        setUploadError(null);
      }
      setFileToUpload(file);
    }
    e.target.value = '';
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
      handleSubmit(e as unknown as React.FormEvent);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-4">
      <div className="relative group">
        <div className={`absolute -inset-0.5 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500 ${isStreaming ? 'opacity-50' : ''}`}></div>

        <form
            onSubmit={handleSubmit}
            className="relative flex items-end gap-2 p-2 bg-zinc-900/90 backdrop-blur-xl border border-white/5 rounded-2xl shadow-2xl transition-all focus-within:ring-1 focus-within:ring-indigo-500/30 focus-within:border-indigo-500/30"
        >
            <button
            type="button"
            onClick={handleUploadClick}
            disabled={isStreaming}
            className="p-3 mb-0.5 text-zinc-400 hover:text-zinc-100 hover:bg-white/5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Attach file"
            title="Upload CSV"
            >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.59a2 2 0 0 1-2.83-2.83l.79-.79"></path></svg>
            </button>

            <textarea
            ref={textareaRef}
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
                hasDataset
                ? "Ask a question about your data..."
                : "Describe your goal or upload a CSV to start..."
            }
            className="flex-1 max-h-[200px] py-3.5 bg-transparent text-zinc-200 placeholder-zinc-500 resize-none focus:outline-none text-sm sm:text-base leading-relaxed scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent"
            rows={1}
            disabled={isStreaming}
            />

            <button
            type="submit"
            disabled={!text.trim() || isStreaming}
            className={`
                mb-1 p-2.5 rounded-xl flex items-center justify-center transition-all duration-300 transform
                ${!text.trim() || isStreaming
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                    : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/25 hover:scale-105 active:scale-95'
                }
            `}
            aria-label="Send message"
            >
                {isStreaming ? (
                    <div className="w-5 h-5 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                )}
            </button>
        </form>
      </div>

      <div className="text-center mt-3">
        <p className="text-[10px] sm:text-xs text-zinc-600">
            ML Buddy can make mistakes. Verify important information.
        </p>
      </div>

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

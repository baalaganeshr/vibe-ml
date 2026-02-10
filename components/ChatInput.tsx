
import React, { useState, useRef, useEffect } from 'react';
import FileUploadModal from './FileUploadModal';
import PaperclipIcon from './icons/PaperclipIcon';
import SendIcon from './icons/SendIcon';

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
    <div className="w-full max-w-3xl mx-auto relative px-4 pb-6">
      <form onSubmit={handleSubmit} className="
        relative flex items-end gap-2 p-2
        bg-zinc-900/90 backdrop-blur-xl
        border border-white/10 rounded-2xl
        shadow-2xl shadow-black/50
        transition-all duration-300 focus-within:border-indigo-500/50 focus-within:ring-1 focus-within:ring-indigo-500/20
      ">
        <button
          type="button"
          onClick={handleUploadClick}
          disabled={isStreaming}
          className="w-10 h-10 flex-shrink-0 rounded-xl flex items-center justify-center text-zinc-400 hover:text-indigo-400 hover:bg-white/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Attach file"
        >
          <PaperclipIcon width={20} height={20} />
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
              ? "Ask a question about your data..."
              : "Describe your goal or upload a CSV..."
          }
          className="flex-1 resize-none bg-transparent text-sm sm:text-base text-zinc-100 placeholder:text-zinc-500 focus:outline-none max-h-32 py-2.5 min-h-[44px]"
          rows={1}
          disabled={isStreaming}
        />
        <button
          type="submit"
          disabled={!text.trim() || isStreaming}
          className="w-10 h-10 flex-shrink-0 rounded-xl bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center text-white disabled:opacity-50 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed transition-all duration-200 transform active:scale-95 shadow-lg shadow-indigo-500/20"
          aria-label="Send message"
        >
            <SendIcon width={18} height={18} strokeWidth={2.5} />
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

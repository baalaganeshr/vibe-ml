import React, { useState, useRef, useEffect } from 'react';
import FileUploadModal from './FileUploadModal';
import SendIcon from './icons/SendIcon';
import UploadIcon from './icons/UploadIcon';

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
      if (textareaRef.current) textareaRef.current.style.height = 'auto';
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      // Basic validation
      if (!ACCEPTED_MIME_TYPES.includes(file.type) && fileExtension !== 'csv') {
        setUploadError(`Invalid file type: .${fileExtension || 'unknown'}. Please select a CSV file.`);
      } else if (file.size > MAX_FILE_SIZE_BYTES) {
        const fileSize = (file.size / 1024 / 1024).toFixed(1);
        setUploadError(`File is too large (${fileSize} MB). Please select a file under ${MAX_FILE_SIZE_MB}MB.`);
      } else {
        setUploadError(null);
      }
      setFileToUpload(file);
      e.target.value = ''; // Reset input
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

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        // Manually trigger submit
        if (text.trim() && !isStreaming) {
             onSendMessage(text);
             setText('');
             if (textareaRef.current) textareaRef.current.style.height = 'auto';
        }
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto relative px-4 pb-6">
      <form
        onSubmit={handleSubmit}
        className={`relative flex items-end gap-2 p-2 bg-zinc-900/80 backdrop-blur-md border border-white/10 rounded-[2rem] shadow-2xl transition-all duration-300 ${isStreaming ? 'opacity-80' : 'hover:border-white/20 hover:bg-zinc-900/90'}`}
      >
        <button
          type="button"
          onClick={handleUploadClick}
          disabled={isStreaming}
          className="w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-0.5"
          aria-label="Attach file"
          title="Upload CSV"
        >
          <UploadIcon className="w-5 h-5" />
        </button>

        <textarea
          ref={textareaRef}
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            hasDataset 
              ? "Ask questions about your data..."
              : "Describe your goal or upload a CSV..."
          }
          className="flex-1 max-h-32 min-h-[44px] py-3 px-2 bg-transparent text-[15px] text-zinc-200 placeholder:text-zinc-500 focus:outline-none resize-none leading-relaxed"
          rows={1}
          disabled={isStreaming}
        />

        <button
          type="submit"
          disabled={!text.trim() || isStreaming}
          className={`w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center transition-all duration-200 mb-0.5 ${
            text.trim() && !isStreaming
                ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/25 transform hover:scale-105 active:scale-95'
                : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
          }`}
          aria-label="Send message"
        >
            <SendIcon className="w-5 h-5 ml-0.5" />
        </button>
      </form>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".csv,.xls,.xlsx"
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

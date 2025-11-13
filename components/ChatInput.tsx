import React, { useState, useRef } from 'react';
import SendIcon from './icons/SendIcon';
import UploadIcon from './icons/UploadIcon';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  onFileUpload: (file: File) => void;
  isStreaming: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  onFileUpload,
  isStreaming,
}) => {
  const [text, setText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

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
      if (file.type === 'text/csv' && file.size <= 10 * 1024 * 1024) {
        onFileUpload(file);
      } else {
        alert('Please upload a valid CSV file under 10MB.');
      }
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".csv"
      />
      <button
        type="button"
        onClick={handleUploadClick}
        disabled={isStreaming}
        className="p-2 text-slate-500 rounded-full hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700 disabled:opacity-50 transition-colors"
      >
        <UploadIcon />
      </button>
      <div className="relative flex-1">
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder="Describe your ML problem..."
          className="w-full resize-none rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 py-3 pl-4 pr-12 text-slate-800 dark:text-slate-200 dark:placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:focus:border-emerald-500 dark:focus:ring-emerald-500 transition-shadow"
          rows={1}
          disabled={isStreaming}
        />
        <button
          type="submit"
          disabled={!text.trim() || isStreaming}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 dark:disabled:bg-slate-500 disabled:cursor-not-allowed transition-colors"
        >
          <SendIcon />
        </button>
      </div>
    </form>
  );
};

export default ChatInput;
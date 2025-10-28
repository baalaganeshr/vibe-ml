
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
        className="p-2 text-gray-500 rounded-full hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 disabled:opacity-50"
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
          className="w-full resize-none rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 py-3 pl-4 pr-12 text-gray-800 dark:text-gray-200 dark:placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500 dark:focus:border-green-500 dark:focus:ring-green-500"
          rows={1}
          disabled={isStreaming}
        />
        <button
          type="submit"
          disabled={!text.trim() || isStreaming}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400 dark:disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          <SendIcon />
        </button>
      </div>
    </form>
  );
};

export default ChatInput;

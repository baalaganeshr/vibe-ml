
import React, { useState, useEffect } from 'react';
import { Sender, type Message } from '../types';
import MLBuddyAvatar from './MLBuddyAvatar';
import AlertTriangleIcon from './icons/AlertTriangleIcon';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';

interface ChatMessageProps {
  message: Message;
  isStreaming: boolean;
  style?: React.CSSProperties;
}

const BlinkingCursor: React.FC = () => (
    <span className="inline-block w-0.5 h-5 bg-slate-400 animate-pulse ml-1 translate-y-0.5"></span>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isStreaming, style }) => {
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    if (isCopied) {
      timeoutId = setTimeout(() => setIsCopied(false), 2000);
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isCopied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setIsCopied(true);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-blue-600 text-white';
    }
    if (isError) {
        return 'bg-red-900/20 border border-red-500/30 text-red-300';
    }
    return 'bg-[#1C1C1C] text-slate-200';
  };
  
  return (
    <div 
        className={`flex items-start gap-4 ${isUser ? 'justify-end' : ''} animate-fade-in`}
        style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0">
            <MLBuddyAvatar />
        </div>
      )}
      <div className={`flex-1 max-w-md sm:max-w-lg lg:max-w-2xl ${isUser ? 'flex justify-end' : ''}`}>
        <div
          className={`relative rounded-2xl px-5 py-3 text-base group ${getBubbleClasses()} ${!isUser && !isError ? 'pr-12' : ''}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-[#141414] rounded-full">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}
          <p className="whitespace-pre-wrap break-words">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </p>
          {!isUser && !isError && !isStreaming && (
            <button
              onClick={handleCopy}
              className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-white bg-[#1C1C1C] hover:bg-white/10 rounded-md opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all duration-200"
              aria-label={isCopied ? "Copied" : "Copy to clipboard"}
              title="Copy message"
            >
              {isCopied ? <CheckIcon className="w-4 h-4 text-emerald-400" /> : <CopyIcon className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;

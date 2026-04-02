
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
    <span className="inline-block w-0.5 h-5 bg-indigo-400 animate-pulse ml-1 translate-y-0.5"></span>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isStreaming, style }) => {
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    if (copied) {
      timeoutId = setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
    return () => clearTimeout(timeoutId);
  }, [copied]);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
  };

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white';
    }
    if (isError) {
        return 'bg-red-900/20 border border-red-500/30 text-red-300';
    }
    return 'bg-zinc-800/50 backdrop-blur-sm text-slate-200 pr-12';
  };
  
  return (
    <div 
        className={`group flex items-start gap-4 ${isUser ? 'justify-end' : ''} animate-fade-in`}
        style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0">
            <MLBuddyAvatar />
        </div>
      )}
      <div className={`flex-1 max-w-md sm:max-w-lg lg:max-w-2xl ${isUser ? 'flex justify-end' : ''}`}>
        <div
          className={`relative rounded-2xl px-5 py-3 text-base ${getBubbleClasses()}`}
        >
          {!isUser && !isStreaming && !isError && (
            <button
              onClick={handleCopy}
              className="absolute top-2 right-2 p-1.5 rounded-md bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none"
              aria-label={copied ? "Copied to clipboard" : "Copy to clipboard"}
              title="Copy to clipboard"
            >
              {copied ? <CheckIcon className="w-4 h-4 text-emerald-400" /> : <CopyIcon className="w-4 h-4" />}
            </button>
          )}
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-[#141414] rounded-full">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}
          <p className="whitespace-pre-wrap break-words">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;

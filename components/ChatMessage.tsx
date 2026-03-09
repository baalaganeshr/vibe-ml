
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
  const [copied, setCopied] = useState(false);
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (copied) {
      timeout = setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
    return () => clearTimeout(timeout);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopied(true);
    } catch (err) {
      console.error('Failed to copy message:', err);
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
      <div className={`flex-1 max-w-md sm:max-w-lg lg:max-w-2xl group ${isUser ? 'flex justify-end' : ''}`}>
        <div
          className={`relative rounded-2xl px-5 py-3 text-base ${!isUser ? 'pr-12' : ''} ${getBubbleClasses()}`}
        >
          {!isUser && !isStreaming && !isError && (
            <button
              onClick={handleCopy}
              className="absolute top-3 right-3 p-1.5 rounded-md text-slate-400 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-blue-500 transition-all cursor-pointer"
              aria-label={copied ? "Copied to clipboard" : "Copy message to clipboard"}
              title={copied ? "Copied!" : "Copy to clipboard"}
            >
              {copied ? <CheckIcon className="w-4 h-4 text-green-400" /> : <CopyIcon className="w-4 h-4" />}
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

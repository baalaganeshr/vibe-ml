
import React, { useState, useEffect } from 'react';
import { Sender, type Message } from '../types';
import MLBuddyAvatar from './MLBuddyAvatar';
import AlertTriangleIcon from './icons/AlertTriangleIcon';

interface ChatMessageProps {
  message: Message;
  isStreaming: boolean;
  style?: React.CSSProperties;
}

const BlinkingCursor: React.FC = () => (
    <span className="inline-block w-0.5 h-5 bg-indigo-400 animate-pulse ml-1 translate-y-0.5"></span>
);

const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
);


const ChatMessage: React.FC<ChatMessageProps> = ({ message, isStreaming, style }) => {
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timeout = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timeout);
    }
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopied(true);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md';
    }
    if (isError) {
        return 'bg-rose-950/30 border border-rose-500/30 text-rose-200 backdrop-blur-md';
    }
    return 'bg-zinc-800/50 backdrop-blur-md text-slate-200 border border-white/5 shadow-sm';
  };
  
  return (
    <div 
        className={`flex items-start gap-4 group ${isUser ? 'justify-end' : ''} animate-fade-in`}
        style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0 mt-1">
            <MLBuddyAvatar />
        </div>
      )}
      <div className={`flex-1 max-w-md sm:max-w-lg lg:max-w-2xl ${isUser ? 'flex justify-end' : ''}`}>
        <div
          className={`relative rounded-3xl px-6 py-4 text-base leading-relaxed ${getBubbleClasses()} ${!isUser && !isError ? 'pr-12' : ''}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1.5 bg-zinc-950 rounded-full border border-rose-500/30">
                  <AlertTriangleIcon className="w-4 h-4 text-rose-400" />
              </div>
          )}

          <p className="whitespace-pre-wrap break-words">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </p>

          {!isUser && !isError && !isStreaming && (
            <button
              onClick={handleCopy}
              className={`absolute top-4 right-4 p-2 rounded-lg transition-all duration-200 focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-indigo-500 ${
                copied
                  ? 'bg-emerald-500/20 text-emerald-400 opacity-100'
                  : 'text-slate-400 hover:text-white hover:bg-white/10 opacity-0 group-hover:opacity-100'
              }`}
              aria-label={copied ? "Copied" : "Copy to clipboard"}
              title="Copy message"
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;

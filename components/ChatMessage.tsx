import React, { useState } from 'react';
import { Sender, type Message } from '../types';
import MLBuddyAvatar from './MLBuddyAvatar';
import AlertTriangleIcon from './icons/AlertTriangleIcon';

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
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const getBubbleClasses = () => {
    if (isUser) {
      return 'bg-indigo-600 text-white rounded-2xl rounded-tr-sm';
    }
    if (isError) {
      return 'bg-red-900/20 border border-red-500/30 text-red-300 rounded-2xl rounded-tl-sm';
    }
    return 'bg-zinc-800/50 text-slate-200 border border-white/5 rounded-2xl rounded-tl-sm pr-12';
  };

  return (
    <div
      className={`group flex items-start gap-4 ${isUser ? 'justify-end' : ''} animate-fade-in`}
      style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0 pt-1">
          <MLBuddyAvatar />
        </div>
      )}
      <div className={`flex-1 max-w-md sm:max-w-lg lg:max-w-2xl ${isUser ? 'flex justify-end' : ''}`}>
        <div
          className={`relative px-5 py-3 text-base shadow-sm ${getBubbleClasses()}`}
        >
          {isError && (
            <div className="absolute -left-2 -top-2 p-1 bg-[#141414] rounded-full">
              <AlertTriangleIcon className="w-4 h-4 text-red-400" />
            </div>
          )}

          {!isUser && !isError && (
            <button
              onClick={handleCopy}
              className="absolute top-2 right-2 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-all duration-200 focus:opacity-100 focus:outline-none"
              title="Copy to clipboard"
            >
              {copied ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400"><polyline points="20 6 9 17 4 12"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              )}
            </button>
          )}

          <div className="whitespace-pre-wrap break-words leading-relaxed">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;

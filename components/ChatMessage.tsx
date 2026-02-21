
import React, { useState } from 'react';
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
    <span className="inline-block w-0.5 h-5 bg-indigo-400 animate-pulse ml-0.5 translate-y-0.5 rounded-full"></span>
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
      console.error('Failed to copy:', err);
    }
  };

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md border border-white/10';
    }
    if (isError) {
        return 'bg-red-500/10 border border-red-500/20 text-red-200 shadow-sm';
    }
    return 'bg-zinc-800/50 backdrop-blur-sm border border-white/5 text-slate-200 shadow-sm';
  };
  
  return (
    <div 
        className={`group flex items-start gap-4 ${isUser ? 'justify-end' : ''} animate-fade-in`}
        style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0 mt-1">
            <MLBuddyAvatar />
        </div>
      )}

      <div className={`relative flex max-w-[85%] sm:max-w-[75%] lg:max-w-[65%] flex-col ${isUser ? 'items-end' : 'items-start'}`}>

        {/* Name Label */}
        <span className={`text-xs font-medium text-slate-500 mb-1.5 px-1 ${isUser ? 'mr-1' : 'ml-1'}`}>
            {isUser ? 'You' : 'ML Buddy'}
        </span>

        <div
          className={`relative rounded-2xl px-5 py-3.5 text-[15px] leading-relaxed ${getBubbleClasses()} ${isUser ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-zinc-900 rounded-full border border-red-500/30">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}

          <div className={`whitespace-pre-wrap break-words ${!isUser ? 'pr-8' : ''}`}>
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </div>

          {!isUser && !isError && !isStreaming && (
            <button
              onClick={handleCopy}
              className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-md transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
              aria-label="Copy to clipboard"
              title="Copy to clipboard"
            >
              {copied ? <CheckIcon className="w-3.5 h-3.5 text-emerald-400" /> : <CopyIcon className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;

import React, { useState } from 'react';
import { Sender, type Message } from '../types';
import MLBuddyAvatar from './MLBuddyAvatar';
import AlertTriangleIcon from './icons/AlertTriangleIcon';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';
import UserIcon from './icons/UserIcon';

interface ChatMessageProps {
  message: Message;
  isStreaming: boolean;
  style?: React.CSSProperties;
}

const BlinkingCursor: React.FC = () => (
    <span className="inline-block w-0.5 h-5 bg-indigo-400 animate-pulse ml-1 align-middle translate-y-0.5"></span>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isStreaming, style }) => {
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    if (!message.text) return;
    try {
      await navigator.clipboard.writeText(message.text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const getBubbleClasses = () => {
    if (isUser) {
        // User: Gradient background
        return 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-2xl rounded-tr-sm shadow-lg shadow-indigo-500/10 border border-transparent';
    }
    if (isError) {
        // Error
        return 'bg-red-900/10 border border-red-500/20 text-red-200 rounded-2xl rounded-tl-sm';
    }
    // AI: Glassmorphic
    return 'bg-zinc-800/50 backdrop-blur-md border border-white/5 text-slate-200 rounded-2xl rounded-tl-sm pr-12 shadow-sm';
  };
  
  return (
    <div 
        className={`group flex w-full gap-4 ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}
        style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0 mt-1">
            <MLBuddyAvatar />
        </div>
      )}

      <div className={`relative max-w-[85%] sm:max-w-[80%] lg:max-w-[70%] flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
         {/* Name Label */}
         <span className={`text-xs font-medium text-zinc-500 mb-1.5 px-1 ${isUser ? 'mr-1' : 'ml-1'}`}>
            {isUser ? 'You' : 'ML Buddy'}
         </span>

        <div className={`relative px-5 py-3.5 text-sm sm:text-base leading-relaxed ${getBubbleClasses()}`}>
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-zinc-900 rounded-full border border-red-500/30 z-10">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}

          {/* Copy Button for AI messages */}
          {!isUser && !isError && (
            <button
                onClick={handleCopy}
                className={`absolute top-2 right-2 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200 ${isCopied ? 'opacity-100 text-emerald-400' : 'opacity-0 group-hover:opacity-100 focus:opacity-100'}`}
                aria-label="Copy to clipboard"
                title="Copy to clipboard"
            >
                {isCopied ? <CheckIcon className="w-4 h-4" /> : <CopyIcon className="w-4 h-4" />}
            </button>
          )}

          <div className="whitespace-pre-wrap break-words font-normal">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </div>
        </div>
      </div>

       {isUser && (
        <div className="flex-shrink-0 mt-1">
             <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/5 flex items-center justify-center text-zinc-400">
                <UserIcon className="w-4 h-4" />
            </div>
        </div>
      )}
    </div>
  );
};

export default ChatMessage;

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

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isStreaming, style }) => {
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
  };

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20 rounded-[1.25rem] rounded-tr-sm';
    }
    if (isError) {
        return 'bg-red-500/10 border border-red-500/20 text-red-200 rounded-[1.25rem] rounded-tl-sm backdrop-blur-sm';
    }
    return 'bg-zinc-800/50 border border-white/5 text-slate-200 shadow-sm rounded-[1.25rem] rounded-tl-sm backdrop-blur-sm group-hover:bg-zinc-800/80 transition-colors duration-300';
  };
  
  return (
    <div 
        className={`group flex items-start gap-4 ${isUser ? 'justify-end' : ''} animate-fade-in py-2`}
        style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0 mt-1">
            <MLBuddyAvatar className="w-8 h-8 sm:w-10 sm:h-10" />
        </div>
      )}

      <div className={`relative flex flex-col max-w-[85%] sm:max-w-[75%] lg:max-w-[65%] ${isUser ? 'items-end' : 'items-start'}`}>

        <div
          className={`relative px-6 py-4 text-[15px] leading-relaxed ${getBubbleClasses()} ${!isUser ? 'pr-12' : ''}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-zinc-900 rounded-full border border-red-500/30 shadow-sm">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}

          <div className="whitespace-pre-wrap break-words font-normal tracking-wide">
            {message.text}
            {isStreaming && !isError && (
                 <span className="inline-block w-0.5 h-5 bg-indigo-400 animate-pulse ml-1 align-middle"></span>
            )}
          </div>

           {/* Copy Button for AI messages */}
            {!isUser && !isError && (
                <button
                    onClick={handleCopy}
                    className="absolute top-2 right-2 p-2 text-slate-400 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:text-white hover:bg-white/10 rounded-lg"
                    title="Copy to clipboard"
                    aria-label="Copy message"
                >
                    {copied ? <CheckIcon className="w-4 h-4 text-emerald-400" /> : <CopyIcon className="w-4 h-4" />}
                </button>
            )}
        </div>
      </div>

       {isUser && (
        <div className="flex-shrink-0 mt-1">
             <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-zinc-800/50 border border-white/5 flex items-center justify-center backdrop-blur-sm shadow-sm">
                <UserIcon className="w-5 h-5 text-zinc-400" />
             </div>
        </div>
      )}
    </div>
  );
};

export default ChatMessage;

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
    <span className="inline-block w-0.5 h-5 bg-indigo-400 animate-pulse ml-1 translate-y-0.5"></span>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isStreaming, style }) => {
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text)
        .then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        })
        .catch(err => console.error('Failed to copy:', err));
  };

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20 border border-indigo-500/20';
    }
    if (isError) {
        return 'bg-red-900/20 border border-red-500/30 text-red-300 backdrop-blur-sm';
    }
    // AI message
    return 'bg-zinc-800/50 backdrop-blur-sm border border-white/5 text-slate-200 pr-10 group-hover:bg-zinc-800/70 transition-colors';
  };
  
  return (
    <div 
        className={`flex items-start gap-4 ${isUser ? 'justify-end' : 'group'} animate-fade-in`}
        style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0 mt-1">
            <MLBuddyAvatar />
        </div>
      )}
      <div className={`flex-1 max-w-md sm:max-w-lg lg:max-w-2xl ${isUser ? 'flex justify-end' : 'relative'}`}>
        <div
          className={`relative rounded-2xl px-5 py-3.5 text-base leading-relaxed ${getBubbleClasses()}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-[#141414] rounded-full border border-red-500/30">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}

          {!isUser && !isError && (
             <button
                onClick={handleCopy}
                className="absolute top-2 right-2 p-1.5 rounded-lg text-slate-400 opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-white hover:bg-white/10 transition-all z-10"
                aria-label="Copy message"
                title="Copy to clipboard"
            >
                {isCopied ? <CheckIcon className="w-4 h-4 text-emerald-400" /> : <CopyIcon className="w-4 h-4" />}
            </button>
          )}

          <div className="whitespace-pre-wrap break-words">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;

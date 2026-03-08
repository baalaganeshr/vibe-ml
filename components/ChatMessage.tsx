
import React from 'react';
import { Sender, type Message } from '../types';
import { useState, useEffect } from 'react';
import MLBuddyAvatar from './MLBuddyAvatar';
import AlertTriangleIcon from './icons/AlertTriangleIcon';
import CheckIcon from './icons/CheckIcon';
import CopyIcon from './icons/CopyIcon';

interface ChatMessageProps {
  message: Message;
  isStreaming: boolean;
  style?: React.CSSProperties;
}

const BlinkingCursor: React.FC = () => (
    <span className="inline-block w-0.5 h-5 bg-indigo-400 animate-pulse ml-1 translate-y-0.5"></span>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isStreaming, style }) => {
  const [isCopied, setIsCopied] = useState(false);
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (isCopied) {
      timeoutId = setTimeout(() => {
        setIsCopied(false);
      }, 2000);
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
        return 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white';
    }
    if (isError) {
        return 'bg-red-900/20 border border-red-500/30 text-red-300';
    }
    return 'bg-zinc-800/50 backdrop-blur-sm border border-white/5 text-slate-200';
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
          className={`relative rounded-2xl px-5 py-3 text-base ${getBubbleClasses()} ${!isUser && !isError ? 'pr-12' : ''}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-zinc-900 rounded-full border border-red-500/30">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}

          {!isUser && !isError && (
            <button
              onClick={handleCopy}
              className={`absolute top-3 right-3 p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${isCopied ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 focus:opacity-100'}`}
              aria-label={isCopied ? "Copied" : "Copy to Clipboard"}
              title="Copy message"
            >
              {isCopied ? <CheckIcon className="w-4 h-4 text-emerald-400" /> : <CopyIcon className="w-4 h-4" />}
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

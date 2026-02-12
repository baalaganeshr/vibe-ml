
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
        return 'bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-500/20';
    }
    if (isError) {
        return 'bg-red-950/40 border border-red-500/20 text-red-200';
    }
    return 'bg-zinc-900/80 text-zinc-200 border border-white/5 backdrop-blur-sm';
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
      <div className={`relative flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[85%] sm:max-w-[75%]`}>
        <div
          className={`relative rounded-2xl px-5 py-3.5 text-[0.9375rem] leading-relaxed ${getBubbleClasses()}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-zinc-900 rounded-full border border-red-500/20 shadow-sm">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}
          <div className="whitespace-pre-wrap break-words font-medium">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </div>
        </div>
         {!isUser && !isError && !isStreaming && (
            <button
                onClick={handleCopy}
                className="mt-1 flex items-center gap-1.5 px-2 py-1 text-xs font-medium text-zinc-500 hover:text-indigo-400 transition-all opacity-0 group-hover:opacity-100"
                aria-label="Copy message"
            >
                {copied ? <CheckIcon className="w-3.5 h-3.5" /> : <CopyIcon className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;

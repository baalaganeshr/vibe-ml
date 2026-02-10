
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
    <span className="inline-block w-0.5 h-4 bg-indigo-400 animate-pulse ml-1 translate-y-0.5 rounded-full"></span>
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
        return 'bg-indigo-600 text-white rounded-2xl rounded-tr-sm shadow-md shadow-indigo-900/20';
    }
    if (isError) {
        return 'bg-red-500/10 border border-red-500/20 text-red-200 rounded-2xl rounded-tl-sm';
    }
    return 'bg-zinc-800/80 text-zinc-100 rounded-2xl rounded-tl-sm border border-white/5 shadow-sm';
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
      <div className={`relative flex-1 max-w-md sm:max-w-lg lg:max-w-2xl ${isUser ? 'flex justify-end' : ''}`}>
        <div
          className={`relative px-5 py-3.5 text-[15px] leading-relaxed ${getBubbleClasses()}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-zinc-900 rounded-full border border-red-500/30">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}
          <div className="whitespace-pre-wrap break-words font-normal">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </div>
        </div>

        {!isUser && !isError && (
            <button
                onClick={handleCopy}
                className="absolute -right-8 top-2 p-1.5 rounded-md text-zinc-500 hover:text-zinc-300 hover:bg-white/5 transition-all opacity-0 group-hover:opacity-100"
                title="Copy to clipboard"
            >
                {copied ? <CheckIcon width={14} height={14} className="text-emerald-400" /> : <CopyIcon width={14} height={14} />}
            </button>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;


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

  const handleCopy = () => {
      if (!message.text) return;
      navigator.clipboard.writeText(message.text)
          .then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
          })
          .catch(console.error);
  };

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md border border-transparent';
    }
    if (isError) {
        return 'bg-rose-500/10 border border-rose-500/20 text-rose-200 shadow-sm';
    }
    return 'bg-zinc-800/50 backdrop-blur-sm border border-white/5 text-zinc-200 shadow-sm group'; // Added group for hover effects
  };
  
  return (
    <div 
        className={`flex items-start gap-4 ${isUser ? 'justify-end' : ''} animate-fade-in group/message`}
        style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0 pt-1">
            <MLBuddyAvatar />
        </div>
      )}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-md sm:max-w-lg lg:max-w-2xl`}>
        <div
          className={`relative rounded-2xl px-6 py-3.5 text-base leading-relaxed ${getBubbleClasses()} ${!isUser ? 'pr-12' : ''}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1.5 bg-zinc-900 rounded-full border border-rose-500/30 shadow-sm">
                  <AlertTriangleIcon className="w-4 h-4 text-rose-400" />
              </div>
          )}

          <div className="whitespace-pre-wrap break-words font-normal">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </div>

          {!isUser && !isError && !isStreaming && (
              <button
                onClick={handleCopy}
                className="absolute top-2 right-2 p-1.5 text-zinc-500 hover:text-zinc-200 hover:bg-white/10 rounded-lg transition-all opacity-0 group-hover/message:opacity-100 focus:opacity-100"
                aria-label="Copy message"
                title="Copy to clipboard"
              >
                  {copied ? <CheckIcon className="w-4 h-4 text-emerald-400" /> : <CopyIcon className="w-4 h-4" />}
              </button>
          )}
        </div>
        {/* Optional: Timestamp or status could go here */}
      </div>
    </div>
  );
};

export default ChatMessage;

import React, { useState } from 'react';
import { Sender, type Message } from '../types';
import MLBuddyAvatar from './MLBuddyAvatar';
import AlertTriangleIcon from './icons/AlertTriangleIcon';
import UserIcon from './icons/UserIcon';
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
          console.error('Failed to copy!', err);
      }
  };

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20 border border-indigo-500/20';
    }
    if (isError) {
        return 'bg-red-900/20 border border-red-500/30 text-red-300 backdrop-blur-sm';
    }
    return 'bg-zinc-800/50 text-slate-200 border border-white/5 backdrop-blur-sm shadow-sm';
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
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-md sm:max-w-lg lg:max-w-2xl flex-1`}>
        <div
          className={`relative rounded-2xl px-5 py-3.5 text-[15px] leading-relaxed ${getBubbleClasses()} ${isUser ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1.5 bg-zinc-900 rounded-full border border-red-500/30">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}

          <div className="whitespace-pre-wrap break-words pr-8">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </div>

          {!isUser && !isError && (
              <button
                onClick={handleCopy}
                className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-white bg-black/10 hover:bg-black/20 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                aria-label="Copy to clipboard"
              >
                  {copied ? <CheckIcon className="w-3.5 h-3.5 text-emerald-400"/> : <CopyIcon className="w-3.5 h-3.5"/>}
              </button>
          )}
        </div>
      </div>
       {isUser && (
        <div className="flex-shrink-0 mt-1">
             <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center">
                <UserIcon className="w-4 h-4 text-slate-400"/>
             </div>
        </div>
      )}
    </div>
  );
};

export default ChatMessage;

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
    <span className="inline-block w-0.5 h-4 bg-indigo-400 animate-pulse ml-0.5 translate-y-0.5 rounded-full"></span>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isStreaming, style }) => {
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (message.text) {
        navigator.clipboard.writeText(message.text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }).catch(err => console.error('Failed to copy:', err));
    }
  };

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-indigo-600 text-white rounded-2xl rounded-tr-sm shadow-md shadow-indigo-900/20';
    }
    if (isError) {
        return 'bg-red-900/10 border border-red-500/20 text-red-200 rounded-2xl rounded-tl-sm';
    }
    return 'bg-zinc-800/50 backdrop-blur-sm text-slate-200 border border-white/5 rounded-2xl rounded-tl-sm shadow-sm';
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
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[85%] sm:max-w-[80%] lg:max-w-[75%]`}>
        <div
          className={`relative px-5 py-3.5 text-[15px] leading-relaxed ${getBubbleClasses()}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-zinc-900 rounded-full border border-red-500/20">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}
          <p className="whitespace-pre-wrap break-words tracking-normal font-normal">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </p>
        </div>

        {/* Actions Row */}
        {!isUser && !isError && !isStreaming && (
            <div className="flex items-center gap-2 mt-1.5 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-1">
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-300 transition-colors p-1 rounded hover:bg-white/5"
                    aria-label="Copy to clipboard"
                >
                    {copied ? (
                        <>
                            <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                        </>
                    ) : (
                        <>
                            <CopyIcon className="w-3.5 h-3.5" />
                            <span>Copy</span>
                        </>
                    )}
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
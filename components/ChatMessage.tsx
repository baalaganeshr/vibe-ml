import React, { useState } from 'react';
import { Sender, type Message } from '../types';
import MLBuddyAvatar from './MLBuddyAvatar';
import AlertTriangleIcon from './icons/AlertTriangleIcon';

interface ChatMessageProps {
  message: Message;
  isStreaming: boolean;
  style?: React.CSSProperties;
}

const BlinkingCursor: React.FC = () => (
    <span className="inline-block w-0.5 h-4 bg-indigo-400 animate-pulse ml-0.5 translate-y-0.5"></span>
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
        return 'bg-indigo-600 text-white rounded-2xl rounded-tr-sm shadow-md shadow-indigo-900/20';
    }
    if (isError) {
        return 'bg-rose-900/10 border border-rose-500/20 text-rose-200 rounded-2xl rounded-tl-sm';
    }
    // AI Message
    return 'bg-zinc-800/50 backdrop-blur-sm border border-white/5 text-zinc-100 rounded-2xl rounded-tl-sm shadow-sm';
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
      <div className={`relative flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[85%] sm:max-w-[75%] lg:max-w-[65%]`}>
        <div
          className={`relative px-5 py-3.5 text-[15px] leading-relaxed ${getBubbleClasses()}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-zinc-900 rounded-full border border-rose-500/30">
                  <AlertTriangleIcon className="w-4 h-4 text-rose-400" />
              </div>
          )}
          <div className="whitespace-pre-wrap break-words font-normal tracking-wide">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </div>
        </div>

        {/* Actions for AI messages */}
        {!isUser && !isStreaming && !isError && (
            <div className="mt-1 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-indigo-400 transition-colors px-2 py-1 rounded-md hover:bg-white/5"
                    aria-label="Copy to clipboard"
                >
                    {copied ? (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            <span>Copied</span>
                        </>
                    ) : (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2-2v1"></path></svg>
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

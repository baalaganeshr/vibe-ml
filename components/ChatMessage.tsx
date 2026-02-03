
import React from 'react';
import { Sender, type Message } from '../types';
import MLBuddyAvatar from './MLBuddyAvatar';
import AlertTriangleIcon from './icons/AlertTriangleIcon';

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

  const getBubbleClasses = () => {
    if (isUser) {
        // Gradient for user, white text
        return 'bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-900/20 border border-indigo-500/20';
    }
    if (isError) {
        return 'bg-red-900/10 border border-red-500/20 text-red-300';
    }
    // Subtle glass/dark for AI
    return 'bg-white/5 border border-white/5 text-slate-200';
  };
  
  return (
    <div 
        className={`flex items-start gap-4 ${isUser ? 'justify-end' : ''} animate-fade-in group`}
        style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0 pt-1">
            <MLBuddyAvatar />
        </div>
      )}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[85%] sm:max-w-lg lg:max-w-2xl`}>
        {/* Optional: Add sender name or time here if needed, keeping it clean for now */}
        <div
          className={`relative rounded-2xl px-5 py-3.5 text-base leading-relaxed ${getBubbleClasses()} ${isUser ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-[#141414] rounded-full border border-red-500/30">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}
          <p className="whitespace-pre-wrap break-words">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </p>
        </div>
        {/* Helper actions could go here (copy, regenerate) */}
      </div>
    </div>
  );
};

export default ChatMessage;

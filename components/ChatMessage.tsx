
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
    <span className="inline-block w-1.5 h-4 bg-current opacity-70 animate-pulse ml-1 translate-y-0.5 rounded-full"></span>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isStreaming, style }) => {
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-indigo-600 text-white shadow-sm ring-1 ring-white/10';
    }
    if (isError) {
        return 'bg-red-500/10 border border-red-500/20 text-red-300 shadow-sm';
    }
    return 'bg-zinc-800 text-zinc-100 shadow-sm ring-1 ring-white/5';
  };
  
  return (
    <div 
        className={`flex items-start gap-4 ${isUser ? 'justify-end' : ''} animate-fade-in`}
        style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0">
            <MLBuddyAvatar />
        </div>
      )}
      <div className={`flex-1 max-w-md sm:max-w-lg lg:max-w-2xl ${isUser ? 'flex justify-end' : ''}`}>
        <div
          className={`relative rounded-3xl px-6 py-4 text-[0.95rem] leading-relaxed ${getBubbleClasses()}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-zinc-900 rounded-full border border-red-500/30">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}
          <p className="whitespace-pre-wrap break-words">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;

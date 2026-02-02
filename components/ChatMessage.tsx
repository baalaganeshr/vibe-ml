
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
    <span className="inline-block w-0.5 h-4 bg-indigo-400 animate-pulse ml-0.5 translate-y-0.5"></span>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isStreaming, style }) => {
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20';
    }
    if (isError) {
        return 'bg-red-900/10 border border-red-500/20 text-red-200';
    }
    // AI Message
    return 'bg-white/5 border border-white/5 text-slate-200';
  };
  
  return (
    <div 
        className={`flex items-start gap-4 ${isUser ? 'justify-end' : ''} animate-fade-in`}
        style={style}
    >
      {!isUser && (
        <div className="flex-shrink-0 mt-1">
            <MLBuddyAvatar />
        </div>
      )}
      <div className={`flex-1 max-w-md sm:max-w-lg lg:max-w-2xl ${isUser ? 'flex justify-end' : ''}`}>
        <div
          className={`relative rounded-2xl px-5 py-3.5 text-[0.9375rem] leading-relaxed ${getBubbleClasses()}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-[#141414] rounded-full border border-red-500/20">
                  <AlertTriangleIcon className="w-3.5 h-3.5 text-red-400" />
              </div>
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

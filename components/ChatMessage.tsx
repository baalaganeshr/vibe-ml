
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
    <span className="inline-block w-0.5 h-5 bg-indigo-400 animate-pulse ml-0.5 align-middle"></span>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isStreaming, style }) => {
  const isUser = message.sender === Sender.User;
  const isError = message.isError ?? false;

  const getBubbleClasses = () => {
    if (isUser) {
        return 'bg-gradient-to-r from-indigo-600 to-violet-600 shadow-lg shadow-indigo-500/20 text-white rounded-br-sm';
    }
    if (isError) {
        return 'bg-red-900/10 border border-red-500/20 text-red-200 backdrop-blur-sm';
    }
    // Glassmorphic AI bubble
    return 'bg-zinc-800/50 backdrop-blur-sm border border-white/5 text-slate-200 rounded-bl-sm';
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
        <div
          className={`relative rounded-2xl px-5 py-3.5 text-[15px] leading-relaxed shadow-sm ${getBubbleClasses()}`}
        >
          {isError && (
              <div className="absolute -left-2 -top-2 p-1 bg-[#141414] rounded-full ring-1 ring-red-500/30">
                  <AlertTriangleIcon className="w-4 h-4 text-red-400" />
              </div>
          )}
          <div className="whitespace-pre-wrap break-words">
            {message.text}
            {isStreaming && !isError && <BlinkingCursor />}
          </div>
        </div>
        {/* Copy button or actions could go here, visible on group-hover */}
      </div>
    </div>
  );
};

export default ChatMessage;

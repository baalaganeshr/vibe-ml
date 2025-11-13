import React from 'react';
import { Sender, type Message } from '../types';
import BotIcon from './icons/BotIcon';
import UserIcon from './icons/UserIcon';

interface ChatMessageProps {
  message: Message;
  isStreaming: boolean;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isStreaming }) => {
  const isUser = message.sender === Sender.User;

  return (
    <div className={`flex items-start gap-4 ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-emerald-600 flex items-center justify-center text-white">
          <BotIcon />
        </div>
      )}
      <div
        className={`max-w-md lg:max-w-xl rounded-2xl px-5 py-3 text-base shadow-md ${
          isUser
            ? 'bg-gradient-to-br from-emerald-500 to-green-600 text-white rounded-br-none'
            : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none'
        }`}
      >
        <p className="whitespace-pre-wrap">
          {message.text}
          {isStreaming && <span className="inline-block w-2 h-4 bg-slate-600 dark:bg-slate-400 animate-ping ml-1"></span>}
        </p>
      </div>
      {isUser && (
        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center text-slate-600 dark:text-slate-300">
          <UserIcon />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
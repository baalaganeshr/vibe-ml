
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
        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-green-600 flex items-center justify-center text-white">
          <BotIcon />
        </div>
      )}
      <div
        className={`max-w-md lg:max-w-xl rounded-2xl px-5 py-3 text-base ${
          isUser
            ? 'bg-green-600 text-white rounded-br-none'
            : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none'
        }`}
      >
        <p className="whitespace-pre-wrap">
          {message.text}
          {isStreaming && <span className="inline-block w-2 h-4 bg-gray-600 dark:bg-gray-400 animate-ping ml-1"></span>}
        </p>
      </div>
      {isUser && (
        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-gray-600 dark:text-gray-300">
          <UserIcon />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;

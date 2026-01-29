import React, { useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import ExampleUseCases from './SuggestionChips';
import { type Message } from '../types';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface ChatPanelProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  onFileUpload: (file: File) => void;
  isStreaming: boolean;
  hasDataset: boolean;
  onChatScroll: (isScrolled: boolean) => void;
}

const WelcomeCard: React.FC = () => (
    <div className="text-center p-8 animate-fade-in flex flex-col items-center">
        <div className="w-20 h-20 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl flex items-center justify-center mb-8 ring-1 ring-white/10 shadow-2xl shadow-indigo-500/10">
          <MLBuddyIcon className="w-10 h-10 text-indigo-400"/>
        </div>
        <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-indigo-200 text-4xl sm:text-5xl font-bold mb-4 tracking-tight drop-shadow-sm">
          ML Buddy
        </h1>
        <p className="text-neutral-400 text-lg max-w-md mx-auto leading-relaxed">
          Your AI companion for data analysis. <br className="hidden sm:block"/>
          Describe your goal or upload a CSV to begin.
        </p>
    </div>
);

const ChatPanel: React.FC<ChatPanelProps> = ({
  messages,
  onSendMessage,
  onFileUpload,
  isStreaming,
  hasDataset,
  onChatScroll,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isScrolledRef = useRef<boolean | null>(null);
  const showWelcome = messages.length === 0 && !hasDataset;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) return;

    const handleScroll = () => {
      const isCurrentlyScrolled = scrollElement.scrollTop > 10;
      if (isCurrentlyScrolled !== isScrolledRef.current) {
        isScrolledRef.current = isCurrentlyScrolled;
        onChatScroll(isCurrentlyScrolled);
      }
    };
    
    scrollElement.addEventListener('scroll', handleScroll, { passive: true });
    
    // Check initial scroll position in case of re-render
    handleScroll();

    return () => {
      scrollElement.removeEventListener('scroll', handleScroll);
    };
  }, [onChatScroll]);

  return (
    <div className="flex h-full flex-col bg-transparent">
      <div ref={scrollRef} className={`flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 sm:space-y-8 ${showWelcome ? 'flex flex-col justify-center' : ''}`}>
        {showWelcome && <WelcomeCard />}
        {messages.map((msg, index) => (
          <ChatMessage key={msg.id} message={msg} isStreaming={isStreaming && index === messages.length - 1} style={{ animationDelay: `${Math.min(index * 100, 500)}ms` }} />
        ))}
      </div>
      {!hasDataset && messages.length === 0 && <ExampleUseCases onSendMessage={onSendMessage} />}
      <div className="border-t border-neutral-800 p-4 sm:p-6 bg-neutral-900/30 backdrop-blur-md">
        <ChatInput onSendMessage={onSendMessage} onFileUpload={onFileUpload} isStreaming={isStreaming} hasDataset={hasDataset} />
      </div>
    </div>
  );
};

export default ChatPanel;
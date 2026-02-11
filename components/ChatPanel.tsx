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
    <div className="flex flex-col items-center justify-center p-8 text-center animate-fade-in">
        <div className="mb-6 rounded-2xl bg-zinc-900/50 p-4 shadow-xl ring-1 ring-white/10 backdrop-blur-md">
            <MLBuddyIcon className="h-10 w-10 text-indigo-500" />
        </div>
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Welcome to ML Buddy
        </h1>
        <p className="max-w-md text-base leading-relaxed text-zinc-400">
            I can help you analyze data and train machine learning models. Upload a CSV file or describe your goal to get started.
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
      <div className="p-4 sm:p-6 pb-6 sm:pb-8">
        <ChatInput onSendMessage={onSendMessage} onFileUpload={onFileUpload} isStreaming={isStreaming} hasDataset={hasDataset} />
      </div>
    </div>
  );
};

export default ChatPanel;
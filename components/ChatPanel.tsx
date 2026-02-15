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
    <div className="text-center p-8 animate-fade-in">
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-indigo-500/20 to-violet-500/20 border border-white/5 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-indigo-500/10">
            <MLBuddyIcon className="w-8 h-8 text-indigo-400"/>
        </div>
        <h1 className="text-white text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Welcome to ML Buddy</h1>
        <p className="text-zinc-400 max-w-md mx-auto text-lg leading-relaxed">
            I can help you analyze data and build machine learning models.
            Describe your goal or upload a CSV to get started.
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
        // Smooth scroll to bottom
        scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isStreaming]);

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
    handleScroll();

    return () => {
      scrollElement.removeEventListener('scroll', handleScroll);
    };
  }, [onChatScroll]);

  return (
    <div className="relative h-full flex flex-col bg-zinc-950/50">
      <div
        ref={scrollRef}
        className={`flex-1 overflow-y-auto px-4 sm:px-8 pt-24 pb-48 space-y-6 sm:space-y-8 scroll-smooth ${showWelcome ? 'flex flex-col justify-center items-center' : ''}`}
      >
        {showWelcome && <WelcomeCard />}
        {messages.map((msg, index) => (
          <ChatMessage
            key={msg.id}
            message={msg}
            isStreaming={isStreaming && index === messages.length - 1}
            style={{ animationDelay: `${Math.min(index * 100, 500)}ms` }}
          />
        ))}
        {/* Spacer for bottom input */}
        <div className="h-4" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-transparent z-10 pointer-events-none">
          <div className="pointer-events-auto max-w-3xl mx-auto w-full">
             {!hasDataset && messages.length === 0 && (
                <div className="mb-6 flex justify-center">
                    <ExampleUseCases onSendMessage={onSendMessage} />
                </div>
             )}
             <ChatInput onSendMessage={onSendMessage} onFileUpload={onFileUpload} isStreaming={isStreaming} hasDataset={hasDataset} />
          </div>
      </div>
    </div>
  );
};

export default ChatPanel;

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
    <div className="text-center p-8 animate-fade-in flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center mb-8 border border-white/5 shadow-2xl shadow-indigo-500/10">
            <MLBuddyIcon className="w-8 h-8 text-indigo-400"/>
        </div>
        <h1 className="text-white text-4xl sm:text-5xl font-bold mb-4 tracking-tight bg-gradient-to-br from-white to-zinc-500 bg-clip-text text-transparent">ML Buddy</h1>
        <p className="text-zinc-400 text-lg max-w-md mx-auto leading-relaxed">
            Your AI companion for building machine learning models.
            <br className="hidden sm:block"/>
            Describe your goal or upload data to start.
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
    <div className="flex h-full flex-col bg-transparent relative">
      <div ref={scrollRef} className={`flex-1 overflow-y-auto px-4 sm:px-8 pt-24 pb-6 space-y-8 scroll-smooth ${showWelcome ? 'flex flex-col items-center justify-center' : ''}`}>
        {showWelcome && <WelcomeCard />}
        {messages.map((msg, index) => (
          <ChatMessage key={msg.id} message={msg} isStreaming={isStreaming && index === messages.length - 1} style={{ animationDelay: `${Math.min(index * 100, 500)}ms` }} />
        ))}
        <div className="h-4" /> {/* Spacer */}
      </div>

      <div className="px-4 pb-6 sm:px-8 pt-2 bg-gradient-to-t from-[#09090b] via-[#09090b]/80 to-transparent">
        {!hasDataset && messages.length === 0 && <ExampleUseCases onSendMessage={onSendMessage} />}
        <ChatInput onSendMessage={onSendMessage} onFileUpload={onFileUpload} isStreaming={isStreaming} hasDataset={hasDataset} />
      </div>
    </div>
  );
};

export default ChatPanel;
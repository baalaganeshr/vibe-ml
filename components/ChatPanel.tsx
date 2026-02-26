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
    <div className="flex flex-col items-center text-center p-6 sm:p-12 animate-fade-in max-w-2xl mx-auto">
        <div className="w-20 h-20 mb-8 rounded-3xl bg-gradient-to-br from-indigo-500/10 to-violet-500/10 flex items-center justify-center ring-1 ring-white/10 shadow-2xl shadow-indigo-500/10 backdrop-blur-sm">
             <MLBuddyIcon className="w-10 h-10 text-indigo-400" />
        </div>
        <h1 className="text-zinc-100 text-4xl sm:text-5xl font-bold mb-6 tracking-tight leading-tight">
            Welcome to <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">ML Buddy</span>
        </h1>
        <p className="text-zinc-400 max-w-md mx-auto text-lg leading-relaxed font-light">
            Your conversational AI for machine learning. Describe your goal or upload a CSV to begin.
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
      <div
        ref={scrollRef}
        className={`flex-1 overflow-y-auto px-4 sm:px-8 pt-24 pb-4 space-y-8 scroll-smooth ${showWelcome ? 'flex flex-col justify-center items-center' : ''}`}
      >
        {showWelcome && <WelcomeCard />}
        {messages.map((msg, index) => (
          <ChatMessage key={msg.id} message={msg} isStreaming={isStreaming && index === messages.length - 1} style={{ animationDelay: `${Math.min(index * 100, 500)}ms` }} />
        ))}
        {/* Spacer for bottom input area */}
        <div className="h-4"></div>
      </div>

      <div className="w-full px-4 sm:px-8 pb-6 pt-4 relative z-20 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-transparent">
          {!hasDataset && messages.length === 0 && <ExampleUseCases onSendMessage={onSendMessage} />}
          <ChatInput onSendMessage={onSendMessage} onFileUpload={onFileUpload} isStreaming={isStreaming} hasDataset={hasDataset} />
      </div>
    </div>
  );
};

export default ChatPanel;

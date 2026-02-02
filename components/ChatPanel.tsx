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
        <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/10">
            <MLBuddyIcon className="w-8 h-8 text-indigo-400"/>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white via-slate-200 to-slate-400">
            Welcome to ML Buddy
        </h1>
        <p className="text-slate-400 max-w-xs sm:max-w-md mx-auto text-base leading-relaxed">
            Describe your goal or upload a CSV to begin building your model.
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
      <div className="p-4 sm:p-6 bg-gradient-to-t from-black via-black/90 to-transparent">
        <ChatInput onSendMessage={onSendMessage} onFileUpload={onFileUpload} isStreaming={isStreaming} hasDataset={hasDataset} />
      </div>
    </div>
  );
};

export default ChatPanel;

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
    <div className="text-center p-8 animate-fade-in mt-12">
        <MLBuddyIcon className="w-16 h-16 text-indigo-500/80 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]"/>
        <h1 className="text-white text-3xl sm:text-4xl font-bold mb-3 tracking-tight">Welcome to ML Buddy</h1>
        <p className="text-slate-400 max-w-xs sm:max-w-sm mx-auto leading-relaxed">Describe your goal or upload a CSV to begin building your model.</p>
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
    <div className="relative flex h-full flex-col bg-transparent">
      <div
        ref={scrollRef}
        className={`flex-1 overflow-y-auto px-4 sm:px-8 space-y-6 sm:space-y-8 pt-24 pb-40 ${showWelcome ? 'flex flex-col items-center justify-center' : ''}`}
      >
        {showWelcome && <WelcomeCard />}
        {messages.map((msg, index) => (
          <ChatMessage key={msg.id} message={msg} isStreaming={isStreaming && index === messages.length - 1} style={{ animationDelay: `${Math.min(index * 100, 500)}ms` }} />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-20 flex flex-col items-center gap-2 p-4 sm:p-6 pointer-events-none bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent">
          <div className="w-full max-w-3xl pointer-events-auto transition-all duration-300">
             {!hasDataset && messages.length === 0 && <ExampleUseCases onSendMessage={onSendMessage} />}
          </div>
          <div className="w-full max-w-3xl pointer-events-auto">
             <ChatInput onSendMessage={onSendMessage} onFileUpload={onFileUpload} isStreaming={isStreaming} hasDataset={hasDataset} />
          </div>
      </div>
    </div>
  );
};

export default ChatPanel;

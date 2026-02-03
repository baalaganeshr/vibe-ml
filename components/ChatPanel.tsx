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
    <div className="text-center p-8 animate-fade-in flex flex-col items-center justify-center min-h-[40vh]">
        <div className="relative mb-8 group">
             <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500 rounded-full"></div>
             <div className="relative bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-sm ring-1 ring-white/5 shadow-2xl">
                <MLBuddyIcon className="w-10 h-10 text-indigo-400"/>
             </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-slate-400">
            Welcome to ML Buddy
        </h1>
        <p className="text-slate-400 max-w-sm mx-auto text-lg leading-relaxed">
            Your conversational AI for machine learning. Describe your goal or upload data to start.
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
        className={`flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 scroll-smooth ${showWelcome ? 'flex flex-col justify-center' : ''}`}
      >
        {showWelcome && <WelcomeCard />}
        {messages.map((msg, index) => (
          <ChatMessage
            key={msg.id}
            message={msg}
            isStreaming={isStreaming && index === messages.length - 1}
            style={{ animationDelay: `${Math.min(index * 50, 300)}ms` }}
          />
        ))}
      </div>

      {!hasDataset && messages.length === 0 && (
          <div className="px-4 sm:px-6 lg:px-8">
               <ExampleUseCases onSendMessage={onSendMessage} />
          </div>
      )}

      <div className="p-4 sm:p-6 lg:p-8 pt-2 bg-gradient-to-t from-[#050505] via-[#050505] to-transparent z-10">
        <ChatInput onSendMessage={onSendMessage} onFileUpload={onFileUpload} isStreaming={isStreaming} hasDataset={hasDataset} />
      </div>
    </div>
  );
};

export default ChatPanel;

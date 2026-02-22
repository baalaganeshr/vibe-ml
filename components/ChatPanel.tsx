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
        <div className="w-20 h-20 mx-auto bg-gradient-to-br from-indigo-600/20 to-violet-600/20 rounded-full flex items-center justify-center mb-8 ring-1 ring-white/10 shadow-[0_0_40px_-10px_rgba(99,102,241,0.3)]">
            <MLBuddyIcon className="w-10 h-10 text-indigo-400" />
        </div>
        <h1 className="text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400 text-4xl sm:text-5xl font-bold mb-4 tracking-tight">
            ML Buddy
        </h1>
        <p className="text-zinc-400 max-w-md mx-auto text-lg leading-relaxed">
            Your AI companion for machine learning. Describe your goal or upload a dataset to get started.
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
    <div className="relative flex h-full flex-col bg-transparent">
      <div
        ref={scrollRef}
        className={`flex-1 overflow-y-auto px-4 sm:px-8 pt-24 pb-4 space-y-6 sm:space-y-8 scroll-smooth ${showWelcome ? 'flex flex-col justify-center items-center' : ''}`}
      >
        {showWelcome ? (
             <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[50vh]">
                <WelcomeCard />
             </div>
        ) : (
             <div className="w-full max-w-4xl mx-auto space-y-6 pb-2">
                {messages.map((msg, index) => (
                  <ChatMessage key={msg.id} message={msg} isStreaming={isStreaming && index === messages.length - 1} style={{ animationDelay: `${Math.min(index * 100, 500)}ms` }} />
                ))}
             </div>
        )}
      </div>

      <div className="flex-shrink-0 w-full z-10 pb-4">
         {showWelcome && <ExampleUseCases onSendMessage={onSendMessage} />}
         <ChatInput onSendMessage={onSendMessage} onFileUpload={onFileUpload} isStreaming={isStreaming} hasDataset={hasDataset} />
      </div>
    </div>
  );
};

export default ChatPanel;

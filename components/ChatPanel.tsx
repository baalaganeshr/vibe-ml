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
    <div className="text-center p-8 animate-fade-in flex flex-col items-center justify-center h-full">
        <div className="relative mb-8 group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-zinc-900 ring-1 ring-white/10 rounded-full p-4">
                <MLBuddyIcon className="w-12 h-12 text-white/90"/>
            </div>
        </div>
        <h1 className="text-white text-4xl sm:text-5xl font-bold mb-4 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
            ML Buddy
        </h1>
        <p className="text-slate-400 text-lg max-w-md mx-auto leading-relaxed">
            Your AI-powered data science companion. <br/>
            <span className="text-slate-500 text-sm">Upload a dataset or describe your goal to start.</span>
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
    handleScroll();

    return () => {
      scrollElement.removeEventListener('scroll', handleScroll);
    };
  }, [onChatScroll]);

  return (
    <div className="relative flex h-full flex-col bg-transparent overflow-hidden">
      {/* Messages Area */}
      <div
        ref={scrollRef}
        className={`flex-1 overflow-y-auto px-4 sm:px-8 pt-24 pb-32 scroll-smooth ${showWelcome ? 'flex flex-col justify-center' : ''}`}
      >
        {showWelcome && <WelcomeCard />}

        <div className="space-y-6 max-w-3xl mx-auto w-full">
            {messages.map((msg, index) => (
            <ChatMessage
                key={msg.id}
                message={msg}
                isStreaming={isStreaming && index === messages.length - 1}
                style={{ animationDelay: `${Math.min(index * 100, 500)}ms` }}
            />
            ))}
        </div>
      </div>

      {/* Floating Input Area */}
      <div className="absolute bottom-0 left-0 right-0 z-20 px-4 sm:px-8 pb-6 pt-12 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-transparent pointer-events-none">
        <div className="max-w-3xl mx-auto w-full pointer-events-auto space-y-4">
             {!hasDataset && messages.length === 0 && <ExampleUseCases onSendMessage={onSendMessage} />}
            <ChatInput
                onSendMessage={onSendMessage}
                onFileUpload={onFileUpload}
                isStreaming={isStreaming}
                hasDataset={hasDataset}
            />
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;
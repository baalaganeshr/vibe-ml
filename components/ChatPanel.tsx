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
    <div className="flex flex-col items-center justify-center p-8 animate-fade-in space-y-8 my-auto">
        <div className="relative group">
            <div className="absolute -inset-4 bg-indigo-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition duration-700"></div>
            <div className="relative p-4 bg-zinc-900/50 rounded-2xl ring-1 ring-white/10 shadow-xl backdrop-blur-sm">
                 <MLBuddyIcon className="w-12 h-12 text-indigo-400 drop-shadow-md" />
            </div>
        </div>
        <div className="text-center space-y-3 max-w-md mx-auto">
            <h1 className="text-3xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-zinc-400 tracking-tight pb-1">
                ML Buddy
            </h1>
            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
                Your AI companion for data science. <br className="hidden sm:block"/>
                Describe your goal or upload a CSV to begin.
            </p>
        </div>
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
        // Use smooth scroll only if not initially loading (to avoid jump)
        // But for new messages, smooth is nice.
       scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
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
    <div className="flex h-full flex-col bg-transparent relative overflow-hidden">
      {/* Messages Area */}
      <div
        ref={scrollRef}
        className={`flex-1 overflow-y-auto px-4 sm:px-8 pt-20 pb-2 space-y-8 scroll-smooth scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent ${showWelcome ? 'flex flex-col justify-center' : ''}`}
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
         {/* Spacer for bottom input */}
         <div className="h-4" />
      </div>

      {/* Suggestion Chips (only if empty) */}
      {!hasDataset && messages.length === 0 && (
         <div className="px-4 sm:px-8 pb-4 animate-fade-in-fast">
            <ExampleUseCases onSendMessage={onSendMessage} />
         </div>
      )}

      {/* Input Area */}
      <div className="relative z-10 px-4 pb-6 pt-2 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-transparent">
        <ChatInput
            onSendMessage={onSendMessage}
            onFileUpload={onFileUpload}
            isStreaming={isStreaming}
            hasDataset={hasDataset}
        />
      </div>
    </div>
  );
};

export default ChatPanel;
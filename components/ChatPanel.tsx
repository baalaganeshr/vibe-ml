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
    <div className="text-center p-8 animate-fade-in bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-2xl mx-auto max-w-lg shadow-2xl">
        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500/20 to-violet-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/5">
            <MLBuddyIcon className="w-8 h-8 text-indigo-400"/>
        </div>
        <h1 className="text-white text-3xl font-bold mb-3 tracking-tight">Welcome to ML Buddy</h1>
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
    <div className="flex h-full flex-col bg-transparent relative">
      <div ref={scrollRef} className={`flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 sm:space-y-8 pt-24 ${showWelcome ? 'flex flex-col justify-center' : ''}`}>
        {showWelcome && <WelcomeCard />}
        {messages.map((msg, index) => (
          <ChatMessage key={msg.id} message={msg} isStreaming={isStreaming && index === messages.length - 1} style={{ animationDelay: `${Math.min(index * 100, 500)}ms` }} />
        ))}
      </div>
      {!hasDataset && messages.length === 0 && <div className="px-4 sm:px-8"><ExampleUseCases onSendMessage={onSendMessage} /></div>}
      <div className="p-4 sm:p-6 lg:p-8 bg-transparent">
        <ChatInput onSendMessage={onSendMessage} onFileUpload={onFileUpload} isStreaming={isStreaming} hasDataset={hasDataset} />
      </div>
    </div>
  );
};

export default ChatPanel;
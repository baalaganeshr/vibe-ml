import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`absolute top-0 left-0 right-0 z-50 flex h-16 flex-shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ease-in-out border-b border-white/5 bg-zinc-950/80 backdrop-blur-md`}
    >
      <div className="flex items-center gap-3">
        <MLBuddyIcon className="w-6 h-6 text-white" />
        <h1 className="text-lg font-semibold text-white tracking-tight flex items-center gap-2">
          ML Buddy
          <span className="bg-indigo-500/10 text-indigo-400 uppercase text-[10px] font-bold px-1.5 py-0.5 rounded tracking-wide border border-indigo-500/20">
            Beta
          </span>
        </h1>
      </div>
      <div className="flex items-center gap-4">
        {/* Placeholder for future header actions or user profile */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/20 opacity-0 animate-fade-in" style={{ animationDelay: '500ms', opacity: 1 }}></div>
      </div>
    </header>
  );
};

export default Header;
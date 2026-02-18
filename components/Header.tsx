import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled?: boolean; // Kept for compatibility but unused
}

const Header: React.FC<HeaderProps> = () => {
  return (
    <header
      className="sticky top-0 z-50 flex h-16 flex-shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-black/60 backdrop-blur-md"
    >
      <div className="flex items-center gap-3">
        <MLBuddyIcon className="w-6 h-6 text-white" />
        <h1 className="text-lg font-semibold text-white tracking-tight">ML Buddy</h1>
        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded ml-2 border border-indigo-500/20">
          Beta
        </span>
      </div>
    </header>
  );
};

export default Header;

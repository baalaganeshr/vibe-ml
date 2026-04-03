import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`sticky top-0 z-30 flex h-16 flex-shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ease-in-out ${
        isScrolled
          ? 'border-b border-white/5 bg-zinc-950/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <MLBuddyIcon className="w-6 h-6 text-white" />
        <h1 className="text-lg font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">ML Buddy</h1>
      </div>
    </header>
  );
};

export default Header;
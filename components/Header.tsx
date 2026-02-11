import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`sticky top-0 z-50 flex h-14 shrink-0 items-center justify-between px-6 transition-all duration-300 ease-in-out ${
        isScrolled
          ? 'border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <MLBuddyIcon className="w-6 h-6 text-indigo-500" />
        <h1 className="text-lg font-bold text-zinc-100 tracking-tight">ML Buddy</h1>
      </div>
    </header>
  );
};

export default Header;
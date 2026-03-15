import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`absolute top-0 left-0 right-0 z-50 flex h-16 flex-shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ease-in-out ${
        isScrolled
          ? 'border-b border-white/5 bg-zinc-950/80 backdrop-blur-md shadow-sm'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <MLBuddyIcon className="w-6 h-6 text-white" />
        <h1 className="text-lg font-semibold text-white tracking-tight">ML Buddy</h1>
      </div>
    </header>
  );
};

export default Header;
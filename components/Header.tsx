
import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`sticky top-0 z-50 flex h-16 flex-shrink-0 items-center justify-between px-6 transition-all duration-300 ease-in-out ${
        isScrolled
          ? 'border-b border-white/5 bg-zinc-950/80 backdrop-blur-md shadow-sm'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-1.5 rounded-lg shadow-lg shadow-indigo-500/20">
             <MLBuddyIcon className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-lg font-semibold text-white tracking-tight">ML Buddy</h1>
      </div>
    </header>
  );
};

export default Header;

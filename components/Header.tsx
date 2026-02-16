import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`sticky top-0 z-30 flex h-16 flex-shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ease-in-out border-b ${
        isScrolled
          ? 'border-white/10 bg-black/60 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <MLBuddyIcon className="w-6 h-6 text-white" />
        <h1 className="text-lg font-semibold text-white tracking-tight">ML Buddy</h1>
        <span className="bg-indigo-500/10 text-indigo-400 text-[10px] font-bold px-1.5 py-0.5 rounded border border-indigo-500/20 uppercase tracking-wider ml-1">Beta</span>
      </div>
    </header>
  );
};

export default Header;
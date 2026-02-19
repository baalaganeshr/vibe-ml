import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`absolute top-0 left-0 right-0 z-50 flex h-20 items-center justify-between px-6 sm:px-8 lg:px-10 transition-all duration-500 ease-in-out ${
        isScrolled
          ? 'bg-zinc-950/80 backdrop-blur-md border-b border-white/5 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
            <MLBuddyIcon className="relative w-7 h-7 text-white" />
        </div>
        <div className="flex items-baseline gap-2">
            <h1 className="text-lg font-bold text-white tracking-tight">ML Buddy</h1>
            <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-200 bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">Beta</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
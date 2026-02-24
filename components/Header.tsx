import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className="absolute top-0 left-0 right-0 z-50 flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-zinc-950/80 backdrop-blur-md"
    >
      <div className="flex items-center gap-3">
        <MLBuddyIcon className="w-6 h-6 text-indigo-500" />
        <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold text-white tracking-tight">ML Buddy</h1>
            <span className="bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase px-1.5 py-0.5 rounded tracking-wide border border-indigo-500/20">Beta</span>
        </div>
      </div>
    </header>
  );
};

export default Header;

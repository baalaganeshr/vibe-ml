import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between px-6 transition-all duration-300 ${
        isScrolled
          ? 'bg-zinc-950/80 backdrop-blur-md border-b border-white/5 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="p-1.5 bg-indigo-500/10 rounded-lg">
            <MLBuddyIcon className="w-6 h-6 text-indigo-500" />
        </div>
        <h1 className="text-lg font-semibold text-slate-200 tracking-tight">ML Buddy</h1>
      </div>
    </header>
  );
};

export default Header;

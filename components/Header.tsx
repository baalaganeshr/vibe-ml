import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`sticky top-0 z-30 flex h-14 flex-shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-500 ease-out border-b ${
        isScrolled
          ? 'border-white/[0.08] bg-zinc-950/80 backdrop-blur-md shadow-sm'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
             <MLBuddyIcon className="w-5 h-5" />
        </div>
        <h1 className="text-sm font-semibold text-zinc-100 tracking-wide uppercase">ML Buddy</h1>
      </div>
    </header>
  );
};

export default Header;
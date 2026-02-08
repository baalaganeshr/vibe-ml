import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 border-b ${
        isScrolled
          ? 'border-white/5 bg-zinc-950/80 backdrop-blur-md shadow-sm'
          : 'border-transparent bg-transparent' // or bg-gradient-to-b from-zinc-950/80 to-transparent
      }`}
    >
      <div className="flex items-center gap-3 group cursor-default">
        <div className="p-1.5 bg-indigo-500/10 rounded-lg group-hover:bg-indigo-500/20 transition-colors border border-indigo-500/10">
            <MLBuddyIcon className="w-6 h-6 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
        </div>
        <h1 className="text-lg font-bold text-zinc-200 tracking-tight group-hover:text-white transition-colors">ML Buddy</h1>
      </div>
    </header>
  );
};

export default Header;
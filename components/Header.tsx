import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`sticky top-0 z-50 flex h-14 sm:h-16 flex-shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ease-in-out border-b ${
        isScrolled
          ? 'border-white/10 bg-black/60 backdrop-blur-md shadow-sm'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="flex items-center gap-2.5 sm:gap-3 group cursor-default">
        <div className="p-1.5 rounded-lg bg-indigo-500/10 group-hover:bg-indigo-500/20 transition-colors">
            <MLBuddyIcon className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
        </div>
        <h1 className="text-base sm:text-lg font-semibold text-slate-100 tracking-tight">ML Buddy</h1>
      </div>
    </header>
  );
};

export default Header;
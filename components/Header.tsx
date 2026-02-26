import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`absolute top-0 left-0 right-0 z-50 flex h-16 flex-shrink-0 items-center justify-between px-6 lg:px-8 transition-all duration-300 ease-in-out ${
        isScrolled
          ? 'bg-zinc-950/80 backdrop-blur-md border-b border-white/5 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 rounded-xl ring-1 ring-white/10 shadow-inner">
            <MLBuddyIcon className="w-5 h-5 text-indigo-400" />
        </div>
        <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold text-zinc-100 tracking-tight">ML Buddy</h1>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-indigo-500/10 text-indigo-400 ring-1 ring-inset ring-indigo-500/20 uppercase tracking-wider">
                Beta
            </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
          {/* Placeholder for future actions */}
          <button className="p-2 text-zinc-400 hover:text-white transition-colors rounded-full hover:bg-white/5">
              <span className="sr-only">Settings</span>
              {/* Could add a settings icon here */}
          </button>
      </div>
    </header>
  );
};

export default Header;

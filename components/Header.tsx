import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`absolute top-0 left-0 right-0 z-50 flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ease-in-out ${
        isScrolled
          ? 'bg-zinc-950/80 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="p-1.5 rounded-xl bg-gradient-to-tr from-indigo-500/20 to-violet-500/20 border border-white/5">
             <MLBuddyIcon className="w-5 h-5 text-indigo-400" />
        </div>
        <h1 className="text-lg font-semibold text-zinc-100 tracking-tight">ML Buddy</h1>
      </div>
       <div className="flex items-center gap-4">
           <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center cursor-pointer hover:bg-zinc-700 transition-colors ring-1 ring-black/20">
               <span className="text-xs font-medium text-zinc-400">JD</span>
           </div>
       </div>
    </header>
  );
};

export default Header;

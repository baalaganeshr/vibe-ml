import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

const MLBuddyAvatar: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center ring-2 ring-white/10 shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 mix-blend-overlay"></div>
        <MLBuddyIcon className="w-4 h-4 text-white relative z-10" />
    </div>
);

export default MLBuddyAvatar;
import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

const MLBuddyAvatar: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 ring-1 ring-white/10">
        <MLBuddyIcon className="w-4 h-4 text-white" />
    </div>
);

export default MLBuddyAvatar;

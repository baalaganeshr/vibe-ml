import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

const MLBuddyAvatar: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center ring-2 ring-indigo-500/30 shadow-md shadow-indigo-500/20">
        <MLBuddyIcon className="w-4 h-4 text-white drop-shadow-sm" />
    </div>
);

export default MLBuddyAvatar;
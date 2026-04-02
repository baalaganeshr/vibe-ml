import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

const MLBuddyAvatar: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center ring-1 ring-indigo-500/30">
        <MLBuddyIcon className="w-4 h-4 text-indigo-300" />
    </div>
);

export default MLBuddyAvatar;
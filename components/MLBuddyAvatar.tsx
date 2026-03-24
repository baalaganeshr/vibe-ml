import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

const MLBuddyAvatar: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 shadow-sm ring-1 ring-white/10 flex items-center justify-center">
        <MLBuddyIcon className="w-4 h-4 text-white" />
    </div>
);

export default MLBuddyAvatar;
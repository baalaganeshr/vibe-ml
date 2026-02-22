import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface MLBuddyAvatarProps {
    className?: string;
}

const MLBuddyAvatar: React.FC<MLBuddyAvatarProps> = ({ className = "w-8 h-8" }) => (
    <div className={`${className} rounded-full bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center ring-1 ring-white/10 backdrop-blur-md shadow-inner`}>
        <MLBuddyIcon className="w-1/2 h-1/2 text-indigo-300" />
    </div>
);

export default MLBuddyAvatar;

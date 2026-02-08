import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface MLBuddyAvatarProps {
    className?: string;
}

const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
}

const MLBuddyAvatar: React.FC<MLBuddyAvatarProps> = ({ className }) => (
    <div className={cn("w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center ring-1 ring-blue-500/30", className)}>
        <MLBuddyIcon className="w-4 h-4 text-blue-300" />
    </div>
);

export default MLBuddyAvatar;
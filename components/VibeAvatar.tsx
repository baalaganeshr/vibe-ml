import React from 'react';
import VibeIcon from './icons/VibeIcon';

const VibeAvatar: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center ring-1 ring-indigo-500/30">
        <VibeIcon className="w-4 h-4 text-indigo-300" />
    </div>
);

export default VibeAvatar;

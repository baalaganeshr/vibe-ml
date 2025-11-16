import React from 'react';
import VibeIcon from './icons/VibeIcon';

const VibeAvatar: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center ring-1 ring-blue-500/30">
        <VibeIcon className="w-4 h-4 text-blue-300" />
    </div>
);

export default VibeAvatar;

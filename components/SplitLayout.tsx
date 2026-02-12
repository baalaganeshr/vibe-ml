import React, { useState, useRef, useCallback, useEffect } from 'react';

interface SplitLayoutProps {
  left: React.ReactNode;
  right: React.ReactNode;
}

const SplitLayout: React.FC<SplitLayoutProps> = ({ left, right }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [leftWidth, setLeftWidth] = useState(40); // Start with a 40/60 split
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => {
        setIsDesktop(window.innerWidth >= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const newLeftWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
      if (newLeftWidth > 30 && newLeftWidth < 70) { // Constraints
        setLeftWidth(newLeftWidth);
      }
    }
  }, [isDragging]);

  React.useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return (
    <div ref={containerRef} className="flex h-full w-full flex-col md:flex-row">
      {/* Left Panel */}
      <div
        className="relative h-1/2 w-full md:h-full md:max-w-[70%] md:min-w-[30%]"
        style={isDesktop ? { width: `${leftWidth}%` } : {}}
      >
        {left}
      </div>

      {/* Divider */}
      <div
        className="group relative z-20 -ml-2 -mr-2 hidden h-full w-4 cursor-col-resize items-center justify-center bg-transparent md:flex"
        onMouseDown={handleMouseDown}
      >
        <div className="h-full w-px bg-zinc-800 transition-colors group-hover:bg-indigo-500"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-900 border border-zinc-700 p-1 opacity-0 transition-opacity group-hover:opacity-100 shadow-xl">
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-400">
                <circle cx="8" cy="12" r="1" />
                <circle cx="12" cy="12" r="1" />
                <circle cx="16" cy="12" r="1" />
             </svg>
        </div>
      </div>
      <div className="h-2 w-full cursor-row-resize items-center justify-center bg-transparent md:hidden">
         <div className="h-px w-full bg-white/[.05]"></div>
      </div>


      {/* Right Panel */}
      <div
        className="h-1/2 w-full flex-1 md:h-full"
      >
        {right}
      </div>
    </div>
  );
};

export default SplitLayout;
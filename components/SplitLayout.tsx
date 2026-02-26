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
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const newLeftWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
      if (newLeftWidth > 25 && newLeftWidth < 75) { // Constraints (25-75 is better for usability)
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
    <div ref={containerRef} className="flex h-full w-full flex-col md:flex-row relative">
      {/* Left Panel */}
      <div
        className="relative h-1/2 w-full md:h-full overflow-hidden"
        style={isDesktop ? { width: `${leftWidth}%` } : {}}
      >
        {left}
      </div>

      {/* Divider */}
      <div
        className="group hidden h-full w-4 -ml-2 -mr-2 cursor-col-resize items-center justify-center bg-transparent z-20 md:flex relative select-none"
        onMouseDown={handleMouseDown}
      >
        {/* Invisible hit area line/bg */}
        <div className="absolute inset-y-0 w-px bg-zinc-800 transition-colors group-hover:bg-indigo-500/50 delay-75"></div>

        {/* Visible Handle */}
        <div className="flex h-8 w-4 items-center justify-center rounded-full bg-zinc-900 border border-zinc-700 shadow-lg transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
             <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-400">
                <circle cx="9" cy="12" r="1" />
                <circle cx="15" cy="12" r="1" />
             </svg>
        </div>
      </div>

      {/* Mobile Divider */}
      <div className="h-2 w-full cursor-row-resize items-center justify-center bg-transparent md:hidden flex">
         <div className="h-1 w-12 rounded-full bg-zinc-800"></div>
      </div>


      {/* Right Panel */}
      <div
        className="h-1/2 w-full flex-1 md:h-full overflow-hidden bg-zinc-900/30 backdrop-blur-sm"
      >
        {right}
      </div>
    </div>
  );
};

export default SplitLayout;

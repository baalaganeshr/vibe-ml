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
      let newLeftWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;

      // Constraints 25-75
      if (newLeftWidth < 25) newLeftWidth = 25;
      if (newLeftWidth > 75) newLeftWidth = 75;

      setLeftWidth(newLeftWidth);
    }
  }, [isDragging]);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return (
    <div ref={containerRef} className="flex h-full w-full flex-col md:flex-row bg-transparent">
      {/* Left Panel */}
      <div
        className="relative h-1/2 w-full md:h-full overflow-hidden"
        style={isDesktop ? { width: `${leftWidth}%` } : {}}
      >
        {left}
      </div>

      {/* Divider */}
      <div
        className="group relative z-20 hidden w-4 -ml-2 -mr-2 cursor-col-resize items-center justify-center md:flex select-none"
        onMouseDown={handleMouseDown}
      >
        {/* Visible Line */}
        <div className={`h-full w-px bg-white/5 transition-colors duration-300 ${isDragging ? 'bg-indigo-500' : 'group-hover:bg-indigo-500/50'}`} />

        {/* Handle Icon */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-4 items-center justify-center rounded bg-zinc-900 border border-white/10 transition-opacity duration-200 shadow-sm ${isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
             <svg width="4" height="12" viewBox="0 0 4 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-zinc-500">
                <circle cx="2" cy="2" r="1" fill="currentColor"/>
                <circle cx="2" cy="6" r="1" fill="currentColor"/>
                <circle cx="2" cy="10" r="1" fill="currentColor"/>
            </svg>
        </div>
      </div>

      {/* Mobile Divider */}
      <div className="h-px w-full bg-white/5 md:hidden" />

      {/* Right Panel */}
      <div
        className="h-1/2 w-full flex-1 md:h-full overflow-hidden"
      >
        {right}
      </div>
    </div>
  );
};

export default SplitLayout;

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
      if (newLeftWidth > 25 && newLeftWidth < 75) { // Constraints
        setLeftWidth(newLeftWidth);
      }
    }
  }, [isDragging]);

  React.useEffect(() => {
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
    <div ref={containerRef} className="flex h-full w-full flex-col md:flex-row relative">
      {/* Left Panel */}
      <div
        className="relative h-1/2 w-full md:h-full md:min-w-[25%]"
        style={isDesktop ? { width: `${leftWidth}%` } : {}}
      >
        {left}
      </div>

      {/* Divider */}
      <div
        className="group relative z-40 hidden h-full w-4 -ml-2 -mr-2 cursor-col-resize items-center justify-center bg-transparent md:flex select-none"
        onMouseDown={handleMouseDown}
      >
        {/* Visual Line */}
        <div className={`h-full w-px bg-white/5 transition-all duration-300 ${isDragging ? 'bg-indigo-500 w-0.5 shadow-[0_0_15px_rgba(99,102,241,0.6)]' : 'group-hover:bg-indigo-500/50 group-hover:w-0.5'}`}></div>

        {/* Handle */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-1.5 rounded-full bg-zinc-600 transition-all duration-300 ${isDragging ? 'opacity-100 bg-indigo-500 h-16 w-1.5' : 'opacity-0 group-hover:opacity-100'}`}></div>
      </div>

      {/* Mobile Divider */}
      <div className="h-px w-full bg-white/5 md:hidden"></div>

      {/* Right Panel */}
      <div
        className="h-1/2 w-full flex-1 md:h-full bg-black/20"
      >
        {right}
      </div>
    </div>
  );
};

export default SplitLayout;
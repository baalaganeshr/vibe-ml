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
  };

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    document.body.style.cursor = '';
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const newLeftWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
      if (newLeftWidth > 20 && newLeftWidth < 80) { // Constraints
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
    <div ref={containerRef} className="flex h-full w-full flex-col md:flex-row bg-transparent">
      {/* Left Panel */}
      <div
        className="relative h-1/2 w-full md:h-full md:min-w-[20%]"
        style={isDesktop ? { width: `${leftWidth}%` } : {}}
      >
        {left}
      </div>

      {/* Divider */}
      <div
        className="group relative z-20 hidden h-full w-4 -ml-2 -mr-2 cursor-col-resize items-center justify-center bg-transparent md:flex focus:outline-none"
        onMouseDown={handleMouseDown}
        role="separator"
        aria-valuenow={leftWidth}
      >
        {/* Visible line */}
        <div className={`h-full w-px bg-white/5 transition-colors duration-300 ${isDragging ? 'bg-indigo-500' : 'group-hover:bg-indigo-500/50'}`}></div>

        {/* Handle */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center transition-all duration-200 shadow-xl backdrop-blur-md ${isDragging ? 'opacity-100 scale-110 border-indigo-500/50' : 'opacity-0 group-hover:opacity-100'}`}>
           <svg width="4" height="10" viewBox="0 0 4 10" fill="none" xmlns="http://www.w3.org/2000/svg" className={isDragging ? 'text-indigo-400' : 'text-slate-400'}>
             <circle cx="2" cy="1" r="1" fill="currentColor"/>
             <circle cx="2" cy="5" r="1" fill="currentColor"/>
             <circle cx="2" cy="9" r="1" fill="currentColor"/>
           </svg>
        </div>
      </div>

      {/* Mobile Divider */}
      <div className="h-px w-full bg-white/10 md:hidden"></div>

      {/* Right Panel */}
      <div
        className="h-1/2 w-full flex-1 md:h-full min-w-0"
      >
        {right}
      </div>
    </div>
  );
};

export default SplitLayout;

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
        className="group relative z-20 hidden h-full w-4 -ml-2 -mr-2 cursor-col-resize items-center justify-center bg-transparent md:flex"
        onMouseDown={handleMouseDown}
      >
        {/* Visible line */}
        <div className="h-full w-px bg-white/5 transition-all duration-300 ease-out group-hover:bg-indigo-500 group-hover:shadow-[0_0_8px_rgba(99,102,241,0.6)]"></div>

        {/* Handle Icon */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 bg-zinc-800 border border-zinc-700 rounded-full p-1 shadow-xl">
             <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="2" cy="6" r="1.5" fill="#9ca3af"/>
                <circle cx="6" cy="6" r="1.5" fill="#9ca3af"/>
                <circle cx="10" cy="6" r="1.5" fill="#9ca3af"/>
            </svg>
        </div>
      </div>

      {/* Mobile Divider */}
      <div className="h-2 w-full cursor-row-resize items-center justify-center bg-transparent md:hidden border-b border-white/5">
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
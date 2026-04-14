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
        className={`group hidden h-full w-4 -ml-2 -mr-2 z-10 cursor-col-resize items-center justify-center bg-transparent md:flex ${isDragging ? 'cursor-col-resize' : ''}`}
        onMouseDown={handleMouseDown}
      >
        <div className={`h-full bg-white/[.05] transition-all duration-200 group-hover:bg-indigo-500/80 group-hover:w-0.5 group-hover:shadow-[0_0_8px_rgba(99,102,241,0.5)] ${isDragging ? 'bg-indigo-500 w-0.5 shadow-[0_0_8px_rgba(99,102,241,0.5)]' : 'w-px'}`}></div>
      </div>
      <div className="h-4 w-full -mt-2 -mb-2 z-10 cursor-row-resize items-center justify-center bg-transparent md:hidden group" onMouseDown={handleMouseDown}>
         <div className="h-px w-full bg-white/[.05] transition-all duration-200 group-hover:bg-indigo-500/80 group-hover:h-0.5 group-hover:shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>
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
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
      if (newLeftWidth > 20 && newLeftWidth < 80) { // Relaxed constraints
        setLeftWidth(newLeftWidth);
      }
    }
  }, [isDragging]);

  useEffect(() => {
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
        className="relative h-1/2 w-full md:h-full overflow-hidden"
        style={isDesktop ? { width: `${leftWidth}%` } : {}}
      >
        {left}
      </div>

      {/* Divider */}
      <div
        className={`group hidden h-full w-4 -ml-2 -mr-2 cursor-col-resize items-center justify-center z-50 md:flex select-none transition-colors ${isDragging ? 'cursor-col-resize' : ''}`}
        onMouseDown={handleMouseDown}
      >
        <div className={`h-full w-px transition-all duration-300 ${isDragging ? 'bg-indigo-500 w-0.5 shadow-[0_0_15px_rgba(99,102,241,0.8)]' : 'bg-white/10 group-hover:bg-indigo-500/50'}`}></div>

         {/* Handle Icon */}
         <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-8 rounded-full flex flex-col gap-0.5 items-center justify-center transition-all duration-300 ${isDragging ? 'opacity-100 scale-110' : 'opacity-0 group-hover:opacity-100'}`}>
            <div className="w-1 h-1 rounded-full bg-indigo-400"></div>
            <div className="w-1 h-1 rounded-full bg-indigo-400"></div>
            <div className="w-1 h-1 rounded-full bg-indigo-400"></div>
        </div>
      </div>

      {/* Mobile Divider */}
      <div className="h-2 w-full cursor-row-resize items-center justify-center bg-transparent md:hidden">
         <div className="h-px w-full bg-white/[.05]"></div>
      </div>


      {/* Right Panel */}
      <div
        className="h-1/2 w-full flex-1 md:h-full overflow-hidden border-l border-white/5 bg-[#09090b]/30"
      >
        {right}
      </div>
    </div>
  );
};

export default SplitLayout;

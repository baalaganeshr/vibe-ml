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
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
        document.body.style.cursor = 'auto';
        document.body.style.userSelect = 'auto';
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'auto';
      document.body.style.userSelect = 'auto';
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return (
    <div ref={containerRef} className="flex h-full w-full flex-col md:flex-row bg-zinc-950 overflow-hidden relative isolate">
      {/* Left Panel */}
      <div
        className="relative h-1/2 w-full md:h-full md:max-w-[70%] md:min-w-[30%] transition-[width] duration-75 ease-out"
        style={isDesktop ? { width: `${leftWidth}%` } : {}}
      >
        {left}
      </div>

      {/* Divider */}
      <div
        className={`group hidden h-full w-4 -ml-2 -mr-2 cursor-col-resize items-center justify-center z-40 md:flex relative outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-full select-none touch-none`}
        onMouseDown={handleMouseDown}
        role="separator"
        aria-valuenow={leftWidth}
        aria-valuemin={30}
        aria-valuemax={70}
        tabIndex={0}
      >
        <div className={`h-full w-px bg-white/5 transition-colors duration-200 group-hover:bg-indigo-500/50 ${isDragging ? 'bg-indigo-500' : ''}`}></div>
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-8 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center shadow-lg transition-transform duration-200 ring-1 ring-black/50 ${isDragging ? 'scale-110 bg-zinc-800' : 'group-hover:scale-110'}`}>
            <svg width="4" height="12" viewBox="0 0 4 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-50">
                <circle cx="2" cy="2" r="1" fill="currentColor" className="text-zinc-400"/>
                <circle cx="2" cy="6" r="1" fill="currentColor" className="text-zinc-400"/>
                <circle cx="2" cy="10" r="1" fill="currentColor" className="text-zinc-400"/>
            </svg>
        </div>
      </div>

      {/* Mobile Divider (Horizontal) */}
      <div className="h-4 -mt-2 -mb-2 w-full cursor-row-resize flex items-center justify-center md:hidden z-20 relative select-none">
         <div className="h-px w-full bg-white/5"></div>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-4 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center shadow-lg ring-1 ring-black/50">
             <svg width="12" height="4" viewBox="0 0 12 4" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-50">
                <circle cx="2" cy="2" r="1" fill="currentColor" className="text-zinc-400"/>
                <circle cx="6" cy="2" r="1" fill="currentColor" className="text-zinc-400"/>
                <circle cx="10" cy="2" r="1" fill="currentColor" className="text-zinc-400"/>
            </svg>
          </div>
      </div>


      {/* Right Panel */}
      <div
        className="h-1/2 w-full flex-1 md:h-full overflow-hidden bg-black/20"
      >
        {right}
      </div>
    </div>
  );
};

export default SplitLayout;

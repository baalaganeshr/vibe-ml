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
      if (newLeftWidth > 25 && newLeftWidth < 75) { // Constraints: 25% - 75%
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
    <div ref={containerRef} className="flex h-full w-full flex-col md:flex-row overflow-hidden">
      {/* Left Panel */}
      <div
        className="relative h-1/2 w-full md:h-full overflow-hidden"
        style={isDesktop ? { width: `${leftWidth}%` } : { height: '50%' }}
      >
        {left}
      </div>

      {/* Divider */}
      <div
        className="relative z-20 hidden md:flex w-4 -ml-2 -mr-2 cursor-col-resize items-center justify-center group select-none"
        onMouseDown={handleMouseDown}
      >
        {/* Visible Line */}
        <div
            className={`h-full w-px transition-colors duration-300 ${
                isDragging ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'bg-white/10 group-hover:bg-indigo-500/50'
            }`}
        />

        {/* Handle Icon (Dots) */}
        <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-8 rounded-full flex flex-col items-center justify-center gap-1 transition-opacity duration-300 pointer-events-none ${
                isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
        >
            <div className="w-1 h-1 rounded-full bg-indigo-400/80" />
            <div className="w-1 h-1 rounded-full bg-indigo-400/80" />
            <div className="w-1 h-1 rounded-full bg-indigo-400/80" />
        </div>
      </div>

      {/* Mobile Divider */}
      <div className="h-px w-full bg-white/10 md:hidden flex-shrink-0" />

      {/* Right Panel */}
      <div
        className="h-1/2 w-full flex-1 md:h-full overflow-hidden min-w-0"
      >
        {right}
      </div>
    </div>
  );
};

export default SplitLayout;

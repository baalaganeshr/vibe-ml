import React, { useState, useRef, useCallback } from 'react';

interface SplitLayoutProps {
  left: React.ReactNode;
  right: React.ReactNode;
}

const SplitLayout: React.FC<SplitLayoutProps> = ({ left, right }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [leftWidth, setLeftWidth] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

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
        className="relative h-1/2 w-full md:h-full"
        style={{ width: `calc(${leftWidth}% - 2px)` }}
      >
        {left}
      </div>

      {/* Divider */}
      <div
        className="group hidden h-full w-1 cursor-col-resize items-center bg-slate-200 dark:bg-slate-800 hover:bg-emerald-500 dark:hover:bg-emerald-600 md:flex"
        onMouseDown={handleMouseDown}
      >
        <div className="h-10 w-full rounded-full bg-slate-300 dark:bg-slate-700 transition-colors group-hover:bg-emerald-500 dark:group-hover:bg-emerald-600"></div>
      </div>
      <div className="h-1 w-full cursor-row-resize bg-slate-200 dark:bg-slate-800 md:hidden" />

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
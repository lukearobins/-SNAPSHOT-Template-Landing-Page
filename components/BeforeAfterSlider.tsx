
import React, { useState, useRef, useEffect } from 'react';

interface BeforeAfterSliderProps {
  image: string;
}

const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ image }) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(percent);
  };

  const onStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    handleMove(clientX);
  };

  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      handleMove(clientX);
    };

    const onEnd = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('touchmove', onMove);
      window.addEventListener('touchend', onEnd);
    }

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [isDragging]);

  return (
    <div 
      ref={containerRef}
      className={`veneers-compare-box relative overflow-hidden select-none touch-none rounded-2xl border border-white/10 shadow-2xl transition-transform duration-300 bg-black/20 ${isDragging ? 'cursor-grabbing scale-[1.01]' : 'cursor-ew-resize hover:scale-[1.01]'}`}
      style={{ aspectRatio: '4 / 3' }}
      onMouseDown={onStart}
      onTouchStart={onStart}
    >
      {/* "AFTER" Image (Base Layer - Anchored Right) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <img 
          src={image} 
          alt="After Result" 
          className="absolute top-0 right-0 h-full w-[200%] max-w-none object-cover" 
        />
      </div>
      
      {/* "BEFORE" Image (Top Layer - Anchored Left - Clipped) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-10"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img 
          src={image} 
          alt="Before Result" 
          className="absolute top-0 left-0 h-full w-[200%] max-w-none object-cover" 
        />
      </div>

      {/* Vertical Divider & Handle */}
      <div 
        className="absolute top-0 bottom-0 z-20 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.5)] pointer-events-none"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-[0_0_20px_rgba(0,0,0,0.4)] flex items-center justify-center border-4 border-white">
          <div className="flex gap-1 text-brandBackground">
            <svg className="w-2.5 h-2.5 rotate-180" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
          </div>
        </div>
      </div>

      {/* Scoped Labels */}
      <div className="absolute top-4 left-4 z-30 pointer-events-none">
        <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold tracking-[0.2em] px-3 py-1.5 rounded-lg uppercase border border-white/10">
          BEFORE
        </span>
      </div>
      <div className="absolute top-4 right-4 z-30 pointer-events-none">
        <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold tracking-[0.2em] px-3 py-1.5 rounded-lg uppercase border border-white/10">
          AFTER
        </span>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;

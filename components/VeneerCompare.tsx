
import React, { useState, useRef, useEffect } from 'react';

interface VeneerCompareProps {
  beforeSrc: string;
  afterSrc: string;
  initialPercentage?: number;
}

const VeneerCompare: React.FC<VeneerCompareProps> = ({ 
  beforeSrc, 
  afterSrc, 
  initialPercentage = 50 
}) => {
  const [position, setPosition] = useState(initialPercentage);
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
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    handleMove(clientX);
  };

  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      if ('touches' in e) e.preventDefault();
      const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      handleMove(clientX);
    };

    const onEnd = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('touchmove', onMove, { passive: false });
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
      className={`relative w-full aspect-[2/1] overflow-hidden select-none touch-none rounded-[16px] md:rounded-[20px] shadow-2xl bg-zinc-950 border border-white/5 ${isDragging ? 'cursor-grabbing' : 'cursor-ew-resize'}`}
      onMouseDown={onStart}
      onTouchStart={onStart}
    >
      {/* AFTER IMAGE (Base Layer) */}
      <img 
        src={afterSrc} 
        alt="After Transformation" 
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        loading="lazy"
      />

      {/* BEFORE IMAGE (Top Layer - Clipped) */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img 
          src={beforeSrc} 
          alt="Before Transformation" 
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="lazy"
        />
      </div>

      {/* SLIDER HANDLE & DIVIDER */}
      <div 
        className="absolute top-0 bottom-0 z-20 w-[2px] bg-white/40 pointer-events-none"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-white rounded-full shadow-[0_0_20px_rgba(0,0,0,0.4)] flex items-center justify-center border border-zinc-200 transition-transform duration-200" style={{ transform: `translate(-50%, -50%) ${isDragging ? 'scale(1.1)' : 'scale(1)'}` }}>
          <div className="flex gap-0.5 text-zinc-900">
            <svg className="w-2.5 h-2.5 rotate-180" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
          </div>
        </div>
      </div>

      {/* LABELS */}
      <div className="absolute top-3 left-3 md:top-5 md:left-5 z-30 pointer-events-none">
        <span className="bg-black/50 backdrop-blur-md text-white text-[8px] md:text-[9px] font-bold tracking-[0.2em] px-2.5 py-1 rounded uppercase border border-white/10">
          BEFORE
        </span>
      </div>
      <div className="absolute top-3 right-3 md:top-5 md:right-5 z-30 pointer-events-none">
        <span className="bg-brandPrimary/90 backdrop-blur-md text-white text-[8px] md:text-[9px] font-bold tracking-[0.2em] px-2.5 py-1 rounded uppercase border border-white/10">
          AFTER
        </span>
      </div>
    </div>
  );
};

export default VeneerCompare;

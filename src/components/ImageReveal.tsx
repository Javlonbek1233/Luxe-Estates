import React, { useState, useRef, useEffect } from 'react';

interface SliderRevealProps {
  imageLeft: string;
  imageRight: string;
  labelLeft?: string;
  labelRight?: string;
  heightClass?: string;
}

export function SliderReveal({
  imageLeft,
  imageRight,
  labelLeft = 'Daytime',
  labelRight = 'Golden Hour',
  heightClass = 'h-[500px]',
}: SliderRevealProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) { // Left mouse button is down
      handleMove(e.clientX);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden select-none cursor-ew-resize rounded-lg border border-[#e5e0d8] shadow-lg ${heightClass}`}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseDown={(e) => handleMove(e.clientX)}
      id="slider-reveal-container"
    >
      {/* Right Image (Background) */}
      <img
        src={imageRight}
        alt="After Furnished Facade"
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-4 right-4 bg-black/75 backdrop-blur-md px-3 py-1 text-xs tracking-widest text-[#d4af37] border border-[#d4af37]/20 uppercase">
        {labelRight}
      </div>

      {/* Left Image (Overlay Container) */}
      <div
        className="absolute top-0 left-0 h-full overflow-hidden pointer-events-none transition-[width] duration-75"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={imageLeft}
          alt="Before Structure Facade"
          className="absolute top-0 left-0 h-full object-cover max-w-none pointer-events-none"
          style={{ width: containerRef.current ? containerRef.current.getBoundingClientRect().width : '100vw' }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 bg-[#121212]/90 backdrop-blur-md px-3 py-1 text-xs tracking-widest text-[#faf8f2] border border-[#e5e0d8]/10 uppercase whitespace-nowrap">
          {labelLeft}
        </div>
      </div>

      {/* Divider slider bar */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-[#d4af37] cursor-ew-resize select-none active:bg-white"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Handle */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-[#121212]/95 border-2 border-[#d4af37] rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 active:scale-95 transition-all duration-200">
          <div className="flex gap-[3px] items-center">
            <span className="text-[10px] text-[#faf8f2]">◀</span>
            <span className="text-[10px] text-[#faf8f2]">▶</span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ScrollRevealProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatioClass?: string;
}

export function ScrollReveal({
  src,
  alt,
  className = '',
  aspectRatioClass = 'aspect-video',
}: ScrollRevealProps) {
  const [revealed, setRevealed] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={elementRef}
      className={`relative overflow-hidden group ${aspectRatioClass} ${className}`}
    >
      {/* Shimmer Mask Overlay */}
      <div 
        className={`absolute inset-0 bg-[#121212] z-10 transition-transform duration-[1200ms] ease-out-quint`}
        style={{
          transform: revealed ? 'scaleX(0)' : 'scaleX(1)',
          transformOrigin: 'right',
          transitionTimingFunction: 'cubic-bezier(0.85, 0, 0.15, 1)'
        }}
      />
      
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-all duration-[1600ms] ease-out ${
          revealed ? 'scale-100 opacity-100' : 'scale-115 opacity-0'
        }`}
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
    </div>
  );
}

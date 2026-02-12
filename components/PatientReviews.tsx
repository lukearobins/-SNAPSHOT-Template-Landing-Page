import React, { useState, useEffect, useRef, useCallback } from 'react';

const reviews = [
  {
    name: "Customer Name",
    role: "Business Owner",
    quote: "Working with this team has completely changed our appointment volume. We went from struggling to find leads to having a predictable calendar every single week. Highly recommend!",
    image: "https://picsum.photos/seed/person1/100/100"
  },
  {
    name: "Customer Name",
    role: "Practice Manager",
    quote: "The discovery session was incredibly eye-opening. We finally have a strategy that doesn't rely on random luck. The growth has been consistent and the ROI is clear.",
    image: "https://picsum.photos/seed/person2/100/100"
  },
  {
    name: "Customer Name",
    role: "Founder",
    quote: "A seamless process from start to finish. If you're looking for a reliable way to scale your bookings without wasting money on bad ads, this is the solution.",
    image: "https://picsum.photos/seed/person3/100/100"
  }
];

const extendedReviews = [...reviews, ...reviews, ...reviews];

const PatientReviews: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(reviews.length);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const originalLength = reviews.length;

  const nextSlide = useCallback(() => {
    if (isPaused) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, [isPaused]);

  const prevSlide = () => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  };

  useEffect(() => {
    if (currentIndex >= originalLength * 2) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(currentIndex - originalLength);
      }, 500);
      return () => clearTimeout(timeout);
    }
    if (currentIndex < originalLength) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(currentIndex + originalLength);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, originalLength]);

  useEffect(() => {
    timerRef.current = setInterval(nextSlide, 5000) as any;
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [nextSlide]);

  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    setIsPaused(true);
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setTouchStart(x);
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setTouchEnd(x);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) {
      setIsPaused(false);
      return;
    }
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) nextSlide();
    else if (distance < -minSwipeDistance) prevSlide();
    setTouchStart(null);
    setTouchEnd(null);
    setTimeout(() => setIsPaused(false), 2000);
  };

  return (
    <div className="container mx-auto px-4 overflow-hidden relative">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-tight font-semibold tracking-tight text-white">
          What Our <span className="font-serif italic text-brandPrimary">Customers</span> Have to Say
        </h2>
      </div>

      <div 
        className="relative w-full max-w-6xl mx-auto cursor-grab active:cursor-grabbing"
        onMouseDown={handleTouchStart}
        onMouseMove={handleTouchMove}
        onMouseUp={handleTouchEnd}
        onMouseLeave={handleTouchEnd}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div 
          ref={containerRef}
          className={`flex transition-transform duration-500 ease-in-out ${!isTransitioning ? 'transition-none' : ''}`}
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {extendedReviews.map((review, idx) => {
            const isActive = idx === currentIndex;
            return (
              <div key={idx} className="w-full flex-shrink-0 flex justify-center px-4 md:px-10">
                <div className={`w-full max-w-3xl bg-[#25201E]/40 border border-gold/10 p-8 md:p-16 rounded-[40px] flex flex-col items-center text-center transition-all duration-700 shadow-2xl relative ${isActive ? 'scale-100 opacity-100 border-gold/40 bg-[#25201E]/60' : 'scale-90 opacity-40 grayscale blur-[2px]'}`}>
                  <div className="flex gap-1.5 mb-10">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <svg key={s} className="w-5 h-5 text-brandAccent fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-lg md:text-2xl text-white font-tight mb-12 leading-relaxed max-w-2xl">
                    "{review.quote}"
                  </p>
                  <div className="flex items-center gap-4 text-left">
                    <img src={review.image} alt={review.name} className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-gold/20 object-cover" />
                    <div>
                      <h4 className="font-bold text-white text-lg leading-none">{review.name}</h4>
                      <p className="text-brandPrimary text-[10px] md:text-xs font-tight uppercase tracking-widest mt-1 opacity-70">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PatientReviews;
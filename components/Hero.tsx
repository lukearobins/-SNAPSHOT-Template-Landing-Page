import React from 'react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <div className="relative bg-[#0F0D0C]">
      {/* Hero Container - Height and padding optimized to keep everything Above the Fold */}
      <div className="hero-gradient pt-28 pb-10 px-4 min-h-[85vh] flex flex-col items-center justify-center">
        <div className="max-w-5xl mx-auto text-center">
          
          {/* Refined Social Proof Badge */}
          <div className="inline-flex items-center gap-2.5 border border-white/10 bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-full mb-8 animate-fade-in shadow-xl">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg key={s} className="w-3.5 h-3.5 text-[#FBBC05] fill-current" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>

            <span className="text-[12px] font-tight font-medium text-white/70 uppercase tracking-widest">
              Trusted By 400+ Customers on Google Reviews
            </span>
          </div>

          {/* Pre-Header */}
          <p className="text-sm md:text-base font-bold text-white/60 mb-4 font-tight tracking-[0.15em] uppercase">
            Reliable & predictable appointments for [NICHE]
          </p>

          {/* Main Headline - Bold White (Sentence Case style from reference) */}
          <h1 className="text-4xl md:text-7xl font-tight font-bold tracking-tight text-white leading-[1.05] mb-6 max-w-4xl mx-auto">
            This is the FASTEST way to add an extra 10-20 qualified bookings per month
          </h1>

          {/* Aesthetic Secondary Headline - Gold Italic Serif */}
          <p className="text-3xl md:text-6xl font-serif italic text-brandPrimary mb-12 leading-tight">
            WITHOUT spending a fortune on advertising.
          </p>

          {/* Glowing Blue CTA Button - Styled as a squircle with shadow */}
          <div className="relative inline-block group">
            <div className="absolute -inset-1.5 bg-brandCTA rounded-[22px] blur-md opacity-25 group-hover:opacity-45 transition duration-1000 group-hover:duration-200"></div>
            <button 
              onClick={onCtaClick}
              className="relative bg-brandCTA text-white px-10 py-5 rounded-[22px] text-lg md:text-xl font-tight font-bold flex items-center gap-3 hover:scale-[1.02] transition-all active:scale-95 shadow-xl"
            >
              Book My Appointment
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
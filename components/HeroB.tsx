import React from 'react';

interface HeroProps {
  onCtaClick: () => void;
}

const HeroB: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <div className="hero-gradient pt-36 pb-0 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-4 badge-gradient px-5 py-2 rounded-full mb-8 animate-fade-in shadow-xl">
          <span className="text-sm font-tight font-semibold text-brandPrimary uppercase tracking-widest">
            Reliable and predictable appointments for [niche]
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-tight font-semibold tracking-tight text-white leading-[1.05] mb-8">
          Stop Trading Time 
          <span className="block mt-3">
            For <span className="font-serif italic text-brandPrimary">Unpredictable Bookings</span>
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto mb-10 font-tight leading-relaxed">
          Generate an extra 10-20 qualified appointments every single month without high ad spend.
        </p>

        <div className="relative inline-block group mb-12">
          <div className="absolute -inset-1 bg-brandCTA rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <button 
            onClick={onCtaClick}
            className="relative bg-brandCTA text-white px-10 py-5 rounded-2xl text-xl font-tight font-bold flex items-center gap-3 hover:scale-[1.02] transition-all active:scale-95 shadow-2xl shadow-brandCTA/20"
          >
            Book My Appointment
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroB;
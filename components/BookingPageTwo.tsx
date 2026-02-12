import React, { useEffect } from 'react';
import FirstInBookingEmbed from './FirstInBookingEmbed';

const BookingPageTwo: React.FC = () => {
  useEffect(() => {
    // Strictly lock page-level scrolling and set viewport height
    document.documentElement.style.height = '100%';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.height = '100%';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed'; // Prevents some mobile elastic scrolling
    document.body.style.width = '100%';

    return () => {
      document.documentElement.style.height = '';
      document.documentElement.style.overflow = '';
      document.body.style.height = '';
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-brandBackground font-sans selection:bg-brandCTA selection:text-white flex flex-col overflow-hidden">
      {/* Fixed Headline Section - Minimal height */}
      <header className="shrink-0 text-center pt-8 pb-4 px-4 flex flex-col justify-center animate-fade-in">
        <span className="text-brandPrimary font-bold tracking-[0.2em] uppercase text-[10px] mb-1 block">Final Step</span>
        <h1 className="text-3xl md:text-5xl font-tight font-semibold tracking-tight text-white">
          Choose Your <span className="font-serif italic text-brandPrimary">Appointment Time</span>
        </h1>
      </header>

      {/* Main Content Area - Strictly non-scrolling flex container */}
      <main className="flex-1 min-h-0 px-4 pb-8 flex justify-center items-stretch overflow-hidden">
        <div className="w-full max-w-[920px] h-full flex flex-col">
          {/* Calendar Swap: Replaced GHL with First In */}
          <FirstInBookingEmbed />
        </div>
      </main>
    </div>
  );
};

export default BookingPageTwo;
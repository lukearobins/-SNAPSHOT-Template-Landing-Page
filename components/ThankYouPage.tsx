import React from 'react';

const ThankYouPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-brandBackground font-sans selection:bg-brandCTA selection:text-white">
      <main className="pt-24 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          {/* Large checkmark removed as requested */}
          
          <h1 className="text-5xl md:text-7xl font-tight font-semibold tracking-tight text-white mb-6">
            ✅ You’re Booked!
          </h1>

          <p className="text-xl md:text-2xl text-white/60 mb-16 font-tight max-w-2xl mx-auto">
            Next steps to make sure everything goes smoothly:
          </p>

          <div className="glass p-8 md:p-12 rounded-[40px] border border-gold/10 text-left max-w-3xl mx-auto mb-16">
            <div className="space-y-12">
              {/* Step 1 */}
              <div className="flex gap-6">
                <div className="w-10 h-10 rounded-full bg-brandPrimary text-brandBackground flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div className="space-y-4 flex-1">
                  <h3 className="text-xl font-tight font-bold text-white mt-1.5 leading-relaxed">
                    We've sent you a confirmation by email and text. Please confirm and add the appointment to your calendar so you don't forget.
                  </h3>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-6">
                <div className="w-10 h-10 rounded-full bg-brandPrimary text-brandBackground flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div className="space-y-6 flex-1">
                  <h3 className="text-xl font-tight font-bold text-white mt-1.5">
                    Watch the video below before your appointment.
                  </h3>
                  <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src="https://www.youtube-nocookie.com/embed/R2ihv7hBit0?rel=0&modestbranding=1&playsinline=1"
                      title="Quick Preparation Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ThankYouPage;
import React from 'react';

interface OfferProps {
  onCtaClick: () => void;
}

const Offer: React.FC<OfferProps> = ({ onCtaClick }) => {
  const stackItems = [
    { 
      title: "Discovery Collaboration", 
      desc: "Discuss your unique business goals and vision for growth." 
    },
    { 
      title: "Custom Strategy Roadmap", 
      desc: "A personalized plan detailing exactly how to achieve your target bookings." 
    },
    { 
      title: "Market Analysis", 
      desc: "In-depth review of your current positioning and competitive advantages." 
    },
    { 
      title: "Operational Review", 
      desc: "Audit of your current intake process to identify and fix leaky funnels." 
    },
    { 
      title: "Clear Action Steps", 
      desc: "No fluff. Just the immediate next steps to start scaling your appointments." 
    },
    { 
      title: "Direct Q&A Session", 
      desc: "Get all your technical and strategic questions answered by an expert." 
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
        <div className="animate-fade-in py-4">
          <span className="text-brandPrimary font-bold tracking-[0.2em] uppercase text-xs">THE PROCESS</span>
          <h2 className="text-4xl md:text-6xl font-tight font-semibold tracking-tight mt-4 mb-10 leading-tight text-white">
            Plan Your Growth Strategy in <span className="font-serif italic text-brandPrimary">only 60 Minutes:</span>
          </h2>
          <div className="space-y-10">
            {stackItems.map((item, i) => (
              <div key={i} className="flex gap-5">
                <div className="mt-1 flex-shrink-0">
                  <div className="w-6 h-6 rounded-full bg-brandPrimary/10 border border-brandPrimary/30 flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-brandPrimary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold font-tight text-white mb-1.5">{item.title}</h4>
                  <p className="text-white/50 leading-relaxed font-tight text-base">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 space-y-8 border-t border-white/5 pt-8">
            <p className="text-white/70 text-lg leading-relaxed font-tight">
              Our sessions are designed to provide immediate value. You'll leave with a clear understanding of the bottlenecks holding your business back.
            </p>
          </div>
        </div>

        <div className="md:sticky md:top-32 w-full">
          <div className="bg-[#1A1614] p-10 lg:p-14 rounded-[40px] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.5)] relative overflow-hidden group w-full">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brandPrimary/5 blur-[100px] -mr-32 -mt-32 pointer-events-none"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-tight font-bold mb-12 text-center text-white">Book Your Session</h3>
              
              <div className="space-y-7 mb-12">
                <div className="flex justify-between items-center text-lg">
                  <span className="text-white/60 font-tight">Strategy Session</span>
                  <span className="text-white/30 line-through font-medium">$250</span>
                </div>
                
                <div className="flex justify-between items-center text-lg">
                  <span className="text-white/60 font-tight">Market Analysis</span>
                  <span className="text-white/30 line-through font-medium">$500</span>
                </div>

                <div className="flex justify-between items-center text-lg">
                  <span className="text-white/60 font-tight">Custom Roadmap</span>
                  <span className="text-white/30 line-through font-medium">$750</span>
                </div>

                <div className="h-[1px] bg-white/10 my-4"></div>

                <div className="flex justify-between items-center text-base uppercase tracking-widest text-white/60 font-black">
                  <span>Total Value</span>
                  <span className="line-through">$1,500</span>
                </div>

                <div className="flex justify-between items-center pt-6 border-t border-white/5">
                  <span className="text-2xl font-bold text-white font-tight">Today's Fee</span>
                  <div className="text-right">
                    <span className="text-6xl font-bold text-brandPrimary tracking-tighter">$0.00</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={onCtaClick}
                className="w-full bg-brandCTA text-white px-8 py-6 rounded-[24px] text-xl font-tight font-bold hover:scale-[1.02] transition-all active:scale-95 shadow-[0_20px_40px_rgba(18,111,245,0.15)] hover:shadow-brandCTA/40 mb-10"
              >
                Book My Free Session
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offer;
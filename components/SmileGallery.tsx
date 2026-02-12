import React from 'react';

const SmileGallery: React.FC = () => {
  const genericResults = [
    { title: "Revenue Growth", metric: "+45%", desc: "Significant increase in monthly revenue following implementation." },
    { title: "Lead Volume", metric: "2.5x", desc: "Qualified lead generation multi-plied within 90 days." },
    { title: "Conversion Rate", metric: "+12%", desc: "Optimized booking flow resulted in better appointment show rates." }
  ];

  return (
    <div className="container mx-auto px-4" id="results">
      <div className="flex flex-col items-center mb-12 md:mb-16">
        <h2 className="text-4xl md:text-7xl font-tight font-semibold tracking-tight text-white mb-6 text-center leading-tight">
          Proven Results, Real Stories
        </h2>
        <p className="text-white/60 text-lg md:text-2xl font-tight max-w-3xl text-center leading-relaxed">
          We’ve helped businesses just like yours streamline their operations and scale their appointment bookings.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
        {genericResults.map((result, i) => (
          <div key={i} className="bg-dark-accent p-8 rounded-[32px] border border-gold/10 text-center hover:border-brandPrimary/40 transition-all group">
            <span className="text-5xl font-serif italic text-brandPrimary block mb-4 group-hover:scale-110 transition-transform">
              {result.metric}
            </span>
            <h3 className="text-xl font-bold text-white mb-2">{result.title}</h3>
            <p className="text-white/40 text-sm font-tight leading-relaxed">{result.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SmileGallery;
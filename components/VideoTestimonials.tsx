import React, { useState } from 'react';

const testimonials = [
  { id: '', thumbnail: 'https://picsum.photos/seed/vid1/400/600' },
  { id: '', thumbnail: 'https://picsum.photos/seed/vid2/400/600' },
  { id: '', thumbnail: 'https://picsum.photos/seed/vid3/400/600' },
];

interface VideoTestimonialsProps {
  onCtaClick?: () => void;
}

const VideoTestimonials: React.FC<VideoTestimonialsProps> = ({ onCtaClick }) => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <div className="bg-brandBackground py-24 px-4 overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-tight font-bold text-white text-center mb-16">
          What Our <span className="font-serif italic text-brandPrimary">Clients</span> Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {testimonials.map((video, idx) => (
            <div key={idx} className="relative aspect-[4/5] md:aspect-[3/4] group overflow-hidden rounded-2xl border border-gold/10 shadow-2xl bg-dark-accent">
              <div className="relative w-full h-full">
                <img 
                  src={video.thumbnail} 
                  alt={`Client story thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover brightness-50"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-brandPrimary/20 backdrop-blur-md rounded-full flex items-center justify-center border border-brandPrimary/30">
                    <svg className="w-10 h-10 text-white fill-current translate-x-1" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 flex items-center gap-2">
                  <div className="w-2 h-2 bg-brandPrimary rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Client Story</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VideoTestimonials;
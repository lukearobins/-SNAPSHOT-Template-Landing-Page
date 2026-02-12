import React, { useState } from 'react';

const VideoSection: React.FC = () => {
  const [hasStarted, setHasStarted] = useState(false);
  
  // Use a blank or generic placeholder video for the template
  const videoId = ''; 

  const handleStart = () => {
    setHasStarted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4">
      <div className="relative group cursor-pointer overflow-hidden rounded-[32px] border-8 border-brandBackground shadow-[0_0_80px_rgba(197,160,89,0.15)] bg-dark-accent aspect-video flex items-center justify-center">
        
        {/* The Video Placeholder */}
        {!hasStarted ? (
          <div 
            onClick={handleStart}
            className="absolute inset-0 flex flex-col items-center justify-center bg-brandBackground/40 backdrop-blur-sm z-20 group"
          >
            <div className="bg-brandPrimary text-brandBackground rounded-full p-6 mb-4 shadow-2xl scale-100 group-hover:scale-110 transition-transform">
              <svg className="w-10 h-10 ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            
            <div className="bg-brandBackground/80 border border-gold/30 px-6 py-3 rounded-full flex items-center gap-3">
              <span className="text-white font-tight font-bold tracking-wide">
                [Watch Your Introduction Video]
              </span>
            </div>
          </div>
        ) : (
          <div className="text-white/40 text-center p-12">
            <p className="text-2xl font-serif italic mb-4">Video Playback Placeholder</p>
            <p className="text-sm font-tight">Add your YouTube or Vimeo link here to showcase your process.</p>
          </div>
        )}
        
        <div className="absolute top-8 left-8 flex items-center gap-2">
           <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
           <span className="text-white/60 text-xs font-bold uppercase tracking-widest">Presenter Name</span>
        </div>
      </div>
    </div>
  );
};

export default VideoSection;
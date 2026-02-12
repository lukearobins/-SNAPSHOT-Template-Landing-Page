
import React from 'react';

const props = [
  {
    title: "Know Exactly What Your Smile Will Look Like",
    description: "We show you your new smile on screen, so you can feel 100% sure about the look before anything happens.",
    icon: "⭐",
    image: "https://picsum.photos/seed/dental1/800/600"
  },
  {
    title: "Get a Natural Smile That Actually Fits Your Face",
    description: "We design your smile with ultra thin, custom veneers made by a top level ceramist, so you can feel confident that your smile won’t look fake or overdone.",
    icon: "⭐",
    image: "https://picsum.photos/seed/dental2/800/600"
  },
  {
    title: "Feel Comfortable and In Control the Whole Way",
    description: "We explain everything clearly from the start, so you can relax knowing there is no pressure and last minute surprises.",
    icon: "⭐",
    image: "https://picsum.photos/seed/dental3/800/600"
  }
];

const ValueProps: React.FC = () => {
  return (
    <div className="space-y-32">
      {props.map((prop, idx) => (
        <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16`}>
          <div className="flex-1">
            <div className="text-brandPrimary text-2xl mb-6">
              {prop.icon} <span className="text-xs uppercase font-bold tracking-[0.2em] ml-2">Benefit #{idx + 1}</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-tight font-semibold mb-6 tracking-tight leading-tight">
              {prop.title}
            </h3>
            <p className="text-lg md:text-xl text-white/60 leading-relaxed font-tight">
              {prop.description}
            </p>
          </div>
          <div className="flex-1 w-full">
            <div className="rounded-3xl overflow-hidden border-2 border-gold/20 shadow-2xl aspect-[4/3] relative group">
               <img src={prop.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt={prop.title} />
               <div className="absolute inset-0 bg-gradient-to-t from-brandBackground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <p className="text-brandPrimary font-serif italic text-2xl">Patient Case Result</p>
               </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ValueProps;

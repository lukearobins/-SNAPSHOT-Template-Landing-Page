import React from 'react';

const props = [
  {
    title: "A Proven System for Predictable Growth",
    description: "Stop relying on word of mouth or inconsistent marketing. We implement a structured framework designed to generate qualified interest every single week.",
    icon: "📈",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Qualified Leads That Actually Convert",
    description: "Our process filters out the window shoppers, ensuring that when you do get a booking, it's with someone who is ready to move forward and fits your ideal client profile.",
    icon: "🎯",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Scale Your Operations Without the Stress",
    description: "Free up your time by automating the discovery and booking process. Focus on delivering results while our system handles the heavy lifting of filling your calendar.",
    icon: "⚡",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800"
  }
];

const ValueProps: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-32">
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
                  <p className="text-brandPrimary font-serif italic text-2xl">Client Success Result</p>
               </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ValueProps;
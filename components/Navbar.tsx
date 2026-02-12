import React from 'react';

interface NavbarProps {
  onCtaClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onCtaClick }) => {
  const navItems = [
    { name: 'Results', targetId: 'results' },
    { name: 'The Process', targetId: 'the-process' },
    { name: 'Reviews', targetId: 'reviews' },
    { name: 'FAQs', targetId: 'faqs' }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl">
      <div className="glass px-6 py-3 rounded-2xl flex items-center justify-between shadow-lg">
        <div 
          className="flex flex-col cursor-pointer group" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="h-12 flex items-center justify-center relative">
             <span className="text-xl font-serif italic text-brandPrimary tracking-tight">
               [Your Logo]
             </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button 
              key={item.name} 
              onClick={() => scrollToSection(item.targetId)}
              className="text-white/70 hover:text-brandPrimary font-tight font-medium transition-colors text-sm uppercase tracking-wider outline-none"
            >
              {item.name}
            </button>
          ))}
        </div>

        <button 
          onClick={onCtaClick}
          className="bg-brandCTA text-white px-5 py-2.5 rounded-xl font-tight font-bold hover:bg-blue-600 transition-all active:scale-95 text-sm outline-none"
        >
          Book Discovery Session
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
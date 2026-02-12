import React, { useState } from 'react';

const faqs = [
  { q: "How soon can I expect results?", a: "Many clients start seeing a significant increase in lead volume within the first 30 days. We focus on low-hanging fruit and high-intent channels first to get you a quick win." },
  { q: "What makes this different from other agencies?", a: "We don't just dump raw leads on you. We help you build a system that pre-qualifies them and ensures your calendar is filled with actual appointments, not just window shoppers." },
  { q: "Do I need a huge ad budget to start?", a: "Not at all. While scaling requires investment, we focus on efficient, high-ROI strategies that work even with modest initial budgets." },
  { q: "Who is this session for?", a: "It's for business owners who have a proven service but are struggling to scale their client intake reliably. If you're tired of random luck and want a predictable system, we should talk." },
  { q: "What happens during the discovery session?", a: "It's a high-level strategy meeting. We'll look at your current numbers, find the bottlenecks, and show you exactly how we can add 10-20 qualified bookings per month." }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-tight font-semibold mb-4">Frequently Asked Questions</h2>
        <p className="text-white/50">Everything you need to know about your growth journey.</p>
      </div>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-gold/10 rounded-2xl overflow-hidden bg-dark-accent">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full px-8 py-6 text-left flex justify-between items-center group"
            >
              <span className="text-lg font-tight font-bold text-white/90 group-hover:text-brandPrimary transition-colors">{faq.q}</span>
              <span className={`text-brandPrimary transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>
            <div className={`transition-all duration-300 overflow-hidden ${openIndex === i ? 'max-h-96' : 'max-h-0'}`}>
              <div className="px-8 pb-8 text-white/60 leading-relaxed font-tight">
                {faq.a}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
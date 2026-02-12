import React, { useEffect } from 'react';

const TermsOfService: React.FC = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="min-h-screen bg-brandBackground text-white/80 font-tight py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-tight font-semibold text-white mb-8">Terms of Service</h1>
        <div className="space-y-8 leading-relaxed text-white/60">
          <p>By using this website, you agree to these terms with [Business Name].</p>
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Use of Website</h2>
            <p>This site is for informational and booking purposes only.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Text Messaging</h2>
            <p>Message and data rates may apply. Carriers are not liable for delayed messages.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
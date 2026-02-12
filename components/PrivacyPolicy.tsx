import React, { useEffect } from 'react';

const PrivacyPolicy: React.FC = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="min-h-screen bg-brandBackground text-white/80 font-tight py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-tight font-semibold text-white mb-8">Privacy Policy</h1>
        <div className="space-y-8 leading-relaxed text-white/60">
          <p>[Business Name] values your privacy. This policy explains how we collect and use your data.</p>
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">How We Use Your Information</h2>
            <p>We use your information to facilitate appointments and provide requested services.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">SMS Communication</h2>
            <p>If you opt-in, we may send transactional and marketing messages. Opt-out any time by replying STOP.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
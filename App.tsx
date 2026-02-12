import React, { useState, useEffect } from 'react';
import LandingPageA from './components/LandingPageA';
import BookingPage from './components/BookingPage';
import BookingPageTwo from './components/BookingPageTwo';
import ThankYouPage from './components/ThankYouPage';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import SMSCompliancePage from './components/SMSCompliancePage';

/**
 * Robust Hash-based Navigation
 */
export const navigate = (path: string) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  window.location.hash = normalizedPath;
};

const App: React.FC = () => {
  const parseHash = () => {
    const hash = window.location.hash.replace('#', '') || '/';
    const [pathPart] = hash.split('?');
    return pathPart || '/';
  };

  const [path, setPath] = useState(parseHash());

  useEffect(() => {
    const handleHashChange = () => setPath(parseHash());
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const renderContent = () => {
    // Basic routing
    switch (path) {
      case '/booking': return <BookingPage />;
      case '/booking-2': return <BookingPageTwo />;
      case '/thank-you': return <ThankYouPage />;
      case '/privacy-policy': return <PrivacyPolicy />;
      case '/terms-of-service': return <TermsOfService />;
      case '/opt-in':
      case '/sms-compliance': return <SMSCompliancePage />;
      default: return <LandingPageA />;
    }
  };

  return (
    <div className="app-container">
      {renderContent()}
    </div>
  );
};

export default App;
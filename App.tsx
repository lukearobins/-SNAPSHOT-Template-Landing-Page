import React, { useState, useMemo, useEffect } from 'react';
import LandingPageA from './components/LandingPageA';
import LandingPageB from './components/LandingPageB';
import BookingPage from './components/BookingPage';
import BookingPageTwo from './components/BookingPageTwo';
import ThankYouPage from './components/ThankYouPage';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import SMSCompliancePage from './components/SMSCompliancePage';

// Robust Storage Fallback (In-memory -> Cookie -> LocalStorage)
const memoryStorage: Record<string, string> = {};

const safeStorage = {
  get: (key: string): string | null => {
    try {
      const local = localStorage.getItem(key);
      if (local) return local;
    } catch (e) {}

    try {
      const nameEQ = key + "=";
      const ca = document.cookie.split(';');
      for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
      }
    } catch (e) {}

    return memoryStorage[key] || null;
  },
  set: (key: string, value: string) => {
    memoryStorage[key] = value;
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
    try {
      document.cookie = `${key}=${value}; path=/; max-age=2592000`; // 30 days
    } catch (e) {}
  }
};

/**
 * Robust Hash-based Navigation
 * Standardizes routing to work in environments without server-side redirects.
 */
export const navigate = (path: string) => {
  // Ensure path starts with /
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  window.location.hash = normalizedPath;
};

const App: React.FC = () => {
  // Helper to parse hash into path and search params
  const parseHash = () => {
    const hash = window.location.hash.replace('#', '') || '/';
    const [pathPart, searchPart] = hash.split('?');
    return {
      path: pathPart || '/',
      search: searchPart ? `?${searchPart}` : window.location.search // Fallback to real search if hash search is empty
    };
  };

  const [route, setRoute] = useState(parseHash());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash());
    };

    window.addEventListener('hashchange', handleHashChange);
    // Also listen to popstate for broader compatibility
    window.addEventListener('popstate', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const currentVariant = useMemo(() => {
    const params = new URLSearchParams(route.search);
    const forceVariant = params.get('variant');
    
    if (forceVariant === 'a' || forceVariant === 'b') return forceVariant;
    if (route.path === '/a') return 'a';
    if (route.path === '/b') return 'b';

    let assigned = safeStorage.get('smile_variant');
    if (!assigned) {
      assigned = Math.random() < 0.5 ? 'a' : 'b';
      safeStorage.set('smile_variant', assigned);
    }
    return assigned;
  }, [route.path, route.search]);

  const renderContent = () => {
    // Check path (hash-based)
    if (route.path === '/booking') return <BookingPage />;
    if (route.path === '/booking-2') return <BookingPageTwo />;
    if (route.path === '/thank-you') return <ThankYouPage />;
    if (route.path === '/privacy-policy') return <PrivacyPolicy />;
    if (route.path === '/terms-of-service') return <TermsOfService />;
    if (route.path === '/opt-in' || route.path === '/sms-compliance') return <SMSCompliancePage />;
    
    // Check standard paths as well for hybrid support
    const p = window.location.pathname;
    if (p === '/booking') return <BookingPage />;
    if (p === '/booking-2') return <BookingPageTwo />;
    if (p === '/thank-you') return <ThankYouPage />;
    if (p === '/privacy-policy') return <PrivacyPolicy />;
    if (p === '/terms-of-service') return <TermsOfService />;
    if (p === '/opt-in' || p === '/sms-compliance') return <SMSCompliancePage />;
    
    return currentVariant === 'b' ? <LandingPageB /> : <LandingPageA />;
  };

  return (
    <div className="app-container">
      {renderContent()}
    </div>
  );
};

export default App;
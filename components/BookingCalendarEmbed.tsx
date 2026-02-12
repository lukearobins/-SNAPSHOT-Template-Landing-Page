
import React, { useEffect, useState } from 'react';

interface BookingCalendarEmbedProps {
  onBook: () => void;
  fullName?: string;
  email?: string;
  phone?: string;
}

const BookingCalendarEmbed: React.FC<BookingCalendarEmbedProps> = ({ onBook, fullName, email, phone }) => {
  const [calendarUrl, setCalendarUrl] = useState('');

  useEffect(() => {
    // Standard GHL calendar URL
    const baseUrl = "https://api.leadconnectorhq.com/widget/booking/gJgDTBb0eoNWaamiQCu5";
    const params = new URLSearchParams();
    
    // 1. NAME PRE-FILLING
    if (fullName) {
      const trimmedName = fullName.trim();
      params.append('name', trimmedName);
      params.append('full_name', trimmedName);
      
      const parts = trimmedName.split(/\s+/);
      if (parts.length > 0) {
        params.append('first_name', parts[0]);
        if (parts.length > 1) {
          params.append('last_name', parts.slice(1).join(' '));
        }
      }
    }
    
    // 2. EMAIL PRE-FILLING
    if (email) {
      params.append('email', email);
      params.append('contact_email', email);
    }
    
    // 3. PHONE PRE-FILLING (Enhanced for Country Picker)
    if (phone) {
      // GHL's new phone field with country picker can be sensitive.
      // We'll provide the number in multiple formats and under multiple keys.
      const fullPhone = phone.replace(/\s/g, ''); // e.g., +15550000000
      const digitsOnly = phone.replace(/\D/g, ''); // e.g., 15550000000
      
      // Standard keys
      params.append('phone', fullPhone);
      params.append('phoneNumber', fullPhone);
      params.append('phone_number', fullPhone);
      
      // Fallback keys (sometimes used in specific GHL form versions)
      params.append('contact_phone', fullPhone);
      params.append('p', fullPhone); 
      
      // If the Country Picker is active, it sometimes ignores the '+' 
      // and prefers raw digits to auto-detect the flag.
      params.append('mobile_phone', digitsOnly);
      params.append('cell_phone', digitsOnly);
    }

    const queryString = params.toString();
    setCalendarUrl(queryString ? `${baseUrl}?${queryString}` : baseUrl);
  }, [fullName, email, phone]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // GHL standard postMessage events for successful booking
      if (typeof event.data === 'string' && event.data.includes('booking_confirmed')) {
        onBook();
      } else if (event.data && (event.data.type === 'BOOKING_SUCCESS' || event.data.event_type === 'booking_success')) {
        onBook();
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onBook]);

  if (!calendarUrl) return null;

  return (
    <div className="ghl-card-wrapper-final animate-fade-in">
      <iframe
        src={calendarUrl}
        id="gJgDTBb0eoNWaamiQCu5_1769236319594"
        title="Smile Discovery Calendar"
        className="ghl-iframe-standard-final"
      ></iframe>

      <style>{`
        .ghl-card-wrapper-final {
          width: 100%;
          height: 100%;
          background: #FFFFFF;
          border-radius: 18px;
          overflow: hidden; 
          box-shadow: 0 30px 60px -12px rgba(0, 0, 0, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          flex-direction: column;
          margin: 0;
        }

        .ghl-iframe-standard-final {
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
        }

        @media (max-width: 768px) {
          .ghl-card-wrapper-final {
            border-radius: 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default BookingCalendarEmbed;

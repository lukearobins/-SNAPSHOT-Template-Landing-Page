import React, { useMemo } from 'react';

interface FirstInBookingEmbedProps {
  fullName?: string;
  email?: string;
  phone?: string;
}

const FirstInBookingEmbed: React.FC<FirstInBookingEmbedProps> = ({ fullName, email, phone }) => {
  const calendarUrl = useMemo(() => {
    const baseUrl = "https://dentappt.ai/FIz954";
    const params = new URLSearchParams();
    
    if (fullName) {
      params.append('name', fullName);
      params.append('full_name', fullName);
    }
    if (email) {
      params.append('email', email);
    }
    if (phone) {
      params.append('phone', phone.replace(/\D/g, ''));
    }

    const queryString = params.toString();
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  }, [fullName, email, phone]);

  return (
    <div className="first-in-wrapper animate-fade-in h-full flex flex-col">
      <div className="flex-1 min-h-[500px] md:min-h-[600px]">
        <iframe
          src={calendarUrl}
          title="Smile Discovery Calendar - First In"
          className="first-in-iframe"
          frameBorder="0"
        ></iframe>
      </div>

      <style>{`
        .first-in-wrapper {
          width: 100%;
          background: #FFFFFF;
          border-radius: 12px;
          overflow: hidden; 
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .first-in-iframe {
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
        }
      `}</style>
    </div>
  );
};

export default FirstInBookingEmbed;
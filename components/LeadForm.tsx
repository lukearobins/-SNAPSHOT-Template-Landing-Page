import React, { useState } from 'react';

interface LeadFormProps {
  onClose?: () => void;
  variant: string;
}

const countryCodes = [
  { code: '+1', name: 'US/CA', flag: '🇺🇸' },
  { code: '+44', name: 'UK', flag: '🇬🇧' },
  { code: '+61', name: 'AU', flag: '🇦🇺' },
];

const LeadForm: React.FC<LeadFormProps> = ({ onClose, variant }) => {
  const [selectedCountry, setSelectedCountry] = useState('+1');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(e.currentTarget);
    const name = (formData.get('name') as string || '').trim();
    const phone = (formData.get('phone') as string || '').trim();
    const email = (formData.get('email') as string || '').trim();
    
    const newErrors: { name?: string; phone?: string; email?: string } = {};
    if (name.length < 2) newErrors.name = "Required.";
    if (phone.length < 7) newErrors.phone = "Invalid.";
    if (!email.includes('@')) newErrors.email = "Invalid.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    // Construct Redirect URL (placeholder)
    const baseUrl = "https://dentappt.ai/FIz954"; 
    const params = new URLSearchParams();
    params.append('name', name);
    params.append('email', email);
    params.append('phone', phone);
    
    window.location.href = `${baseUrl}?${params.toString()}`;
  };

  return (
    <div className="relative box-border">
      {onClose && (
        <button onClick={onClose} type="button" className="absolute -top-14 -right-2 text-white/40">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      )}
      
      <form onSubmit={handleSubmit} className={`space-y-4 ${isSubmitting ? 'opacity-50 pointer-events-none' : ''}`} noValidate>
        <div className="space-y-3">
          <div>
            <label className="block text-[9px] font-medium text-white/30 mb-0.5 uppercase tracking-wider">Full Name</label>
            <input required type="text" name="name" placeholder="John Doe" className="w-full bg-brandBackground border-2 border-gold/10 px-4 py-3 rounded-xl outline-none transition-all text-white" />
          </div>
          <div>
            <label className="block text-[9px] font-medium text-white/30 mb-0.5 uppercase tracking-wider">Phone Number</label>
            <div className="flex gap-2">
              <select value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)} className="bg-brandBackground border-2 border-gold/10 px-2 rounded-xl text-white">
                {countryCodes.map(c => <option key={c.code} value={c.code}>{c.flag} {c.code}</option>)}
              </select>
              <input required type="tel" name="phone" placeholder="(555) 000-0000" className="flex-1 bg-brandBackground border-2 border-gold/10 px-4 py-3 rounded-xl text-white" />
            </div>
          </div>
          <div>
            <label className="block text-[9px] font-medium text-white/30 mb-0.5 uppercase tracking-wider">Email Address</label>
            <input required type="email" name="email" placeholder="john@example.com" className="w-full bg-brandBackground border-2 border-gold/10 px-4 py-3 rounded-xl text-white" />
          </div>
          <div className="space-y-2 pt-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" className="mt-1 w-4 h-4 rounded border-gold/20 bg-brandBackground text-brandPrimary" />
              <span className="text-[10px] text-white/40">I consent to receive messages from [Business Name]. Msg/Data rates apply. STOP to opt-out.</span>
            </label>
          </div>
        </div>
        
        <button type="submit" className="w-full bg-brandCTA text-white py-4 rounded-xl text-lg font-bold hover:bg-blue-600 transition-all active:scale-[0.98]">
          {isSubmitting ? 'Redirecting...' : 'Continue To Book My Session'}
        </button>
      </form>
    </div>
  );
};

export default LeadForm;
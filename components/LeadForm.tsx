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
        <button onClick={onClose} type="button" className="absolute -top-14 -right-2 text-white/40 hover:text-white transition-colors">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      )}
      
      <form onSubmit={handleSubmit} className={`space-y-6 ${isSubmitting ? 'opacity-50 pointer-events-none' : ''}`} noValidate>
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-white/70 mb-2 uppercase tracking-widest">Full Name</label>
            <input 
              required 
              type="text" 
              name="name" 
              placeholder="John Doe" 
              className="w-full bg-brandBackground border-2 border-brandPrimary/20 px-4 py-4 rounded-xl outline-none focus:border-brandPrimary transition-all text-white text-lg placeholder:text-white/20" 
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-white/70 mb-2 uppercase tracking-widest">Phone Number</label>
            <div className="flex gap-2">
              <select 
                value={selectedCountry} 
                onChange={(e) => setSelectedCountry(e.target.value)} 
                className="bg-brandBackground border-2 border-brandPrimary/20 px-3 rounded-xl text-white text-lg outline-none focus:border-brandPrimary"
              >
                {countryCodes.map(c => <option key={c.code} value={c.code} className="bg-brandBackground">{c.flag} {c.code}</option>)}
              </select>
              <input 
                required 
                type="tel" 
                name="phone" 
                placeholder="(555) 000-0000" 
                className="flex-1 bg-brandBackground border-2 border-brandPrimary/20 px-4 py-4 rounded-xl text-white text-lg outline-none focus:border-brandPrimary placeholder:text-white/20" 
              />
            </div>
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-white/70 mb-2 uppercase tracking-widest">Email Address</label>
            <input 
              required 
              type="email" 
              name="email" 
              placeholder="john@example.com" 
              className="w-full bg-brandBackground border-2 border-brandPrimary/20 px-4 py-4 rounded-xl text-white text-lg outline-none focus:border-brandPrimary placeholder:text-white/20" 
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div className="pt-4">
            <label className="flex items-start gap-4 cursor-pointer group">
              <div className="relative flex items-center">
                <input type="checkbox" className="peer h-5 w-5 cursor-pointer appearance-none rounded border-2 border-brandPrimary/30 bg-brandBackground checked:bg-brandPrimary checked:border-brandPrimary transition-all" />
                <svg className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 left-0.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-sm text-white/50 leading-tight group-hover:text-white/70 transition-colors">
                I consent to receive messages from [Business Name]. Msg/Data rates apply. STOP to opt-out.
              </span>
            </label>
          </div>
        </div>
        
        <button type="submit" className="w-full bg-brandCTA text-white py-5 rounded-xl text-xl font-bold hover:bg-blue-600 transition-all active:scale-[0.98] shadow-lg shadow-brandCTA/20">
          {isSubmitting ? 'Redirecting...' : 'Continue To Book My Session'}
        </button>
      </form>
    </div>
  );
};

export default LeadForm;
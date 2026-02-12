import React, { useEffect } from 'react';
import LeadForm from './LeadForm';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  variant: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, variant }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-brandBackground/95 backdrop-blur-md animate-fade-in" onClick={onClose} />
      <div className="relative w-full max-w-[800px] max-h-[96vh] bg-dark-accent border border-gold/20 p-5 sm:px-10 sm:py-8 rounded-[32px] shadow-2xl animate-scale-in overflow-y-auto box-border custom-scrollbar">
        <div className="text-center mb-6">
          <h2 className="text-3xl sm:text-4xl font-tight font-semibold tracking-tight mb-1 text-white leading-tight">
            Book My <span className="font-serif italic text-brandPrimary">Appointment</span>
          </h2>
          <p className="text-sm sm:text-base text-white/50 font-tight">
            Take the first step toward predictable growth in your niche.
          </p>
        </div>
        <div className="min-h-[400px]">
          <LeadForm onClose={onClose} variant={variant} />
        </div>
      </div>
    </div>
  );
};

export default Modal;
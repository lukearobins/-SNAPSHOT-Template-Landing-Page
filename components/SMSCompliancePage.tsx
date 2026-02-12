import React from 'react';
import LeadForm from './LeadForm';

const SMSCompliancePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-brandBackground flex flex-col items-center py-16 px-4">
      <div className="w-full max-w-[580px]">
        <div className="bg-dark-accent border border-gold/20 p-8 rounded-[40px] shadow-2xl">
          <h2 className="text-3xl font-tight font-semibold text-white mb-8 text-center">Registration</h2>
          <LeadForm variant="compliance" />
        </div>
        <div className="mt-12 space-y-4 text-white/30 text-[11px] font-tight border-t border-white/5 pt-8">
          <p>• Brand Name: [Business Name]</p>
          <p>• SMS consent is collected explicitly via optional checkboxes.</p>
        </div>
      </div>
    </div>
  );
};

export default SMSCompliancePage;
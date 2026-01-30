import React from 'react';
import { useFormContext } from '../../hooks/useFormContext';
import { Button } from '../../components';
import { SuccessCheckIcon, ShieldCheckIcon } from '../../assets/icons';

export const Success: React.FC = () => {
  const { formData, resetForm } = useFormContext();

  const handleGoToDashboard = () => {
    resetForm();
  };

  const summaryItems = [
    { label: 'Account Type', value: formData.accountType === 'personal' ? 'Personal' : 'Business' },
    { label: 'Email', value: 'jo****@example.com' },
    { label: 'Name', value: `${formData.firstName} ${formData.lastName}` },
    { label: 'Mobile Number', value: `+91 ${formData.phone}` },
  ];

  return (
    <div className="fixed inset-0 bg-gray-500/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
        <div className="flex justify-center mb-6">
          <SuccessCheckIcon />
        </div>
        
        <h2 className="text-2xl  text-dark-text text-center mb-2">You're all set!</h2>
        <p className="text-sm text-secondary-text text-center mb-6">Here's a quick summary of your account details</p>
        
        <div className="bg-light-gray-bg rounded-xl p-4 mb-6">
          {summaryItems.map((item) => (
            <div key={item.label} className="flex justify-between py-2">
              <span className="text-sm text-secondary-text">{item.label}</span>
              <span className="text-sm font-medium text-dark-text">{item.value}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 text-sm mb-6 justify-center">
          <ShieldCheckIcon />
          <span>Your account is secured with bank-grade security.</span>
        </div>

        <Button variant="primary" onClick={handleGoToDashboard} fullWidth>
          Go To Dashboard
        </Button>
      </div>
    </div>
  );
};

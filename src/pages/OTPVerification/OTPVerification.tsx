import React, { useState } from 'react';
import { OTPInput } from '../../components';
import { useFormContext } from '../../hooks/useFormContext';
import { strings } from '../../constants/strings';

export const OTPVerification: React.FC = () => {
  const { formData, updateFormData } = useFormContext();
  const [resendTimer, setResendTimer] = useState(0);

  const handleResend = () => {
    if (resendTimer === 0) {
      setResendTimer(30);
      const interval = setInterval(() => {
        setResendTimer(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[#6B7280] mt-12 ml-24">{ strings.steps.otp.subtitle}</p>
      <OTPInput
        value={formData.otp}
        onChange={(otp) => updateFormData({ otp })}
      />
      <div className="flex items-center justify-center gap-2 text-sm">
        <span className="text-[#6B7280]">{strings.steps.otp.didNotReceive}</span>
        {resendTimer > 0 ? (
          <span className="text-[#6B7280]">{strings.steps.otp.resendIn} {resendTimer}s</span>
        ) : (
          <button 
            className="text-[#0D50DF] font-medium bg-transparent border-none cursor-pointer hover:underline"
            onClick={handleResend}
          >
            {strings.steps.otp.resend}
          </button>
        )}
      </div>
    </div>
  );
};

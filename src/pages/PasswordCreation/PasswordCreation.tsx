import React, { useState } from 'react';
import { Input } from '../../components';
import { useFormContext } from '../../hooks/useFormContext';
import { strings } from '../../constants/strings';

export const PasswordCreation: React.FC = () => {
  const { formData, updateFormData } = useFormContext();
  const [touched, setTouched] = useState({ password: false, confirmPassword: false });

  const passwordError = touched.password && formData.password.length < 6 
    ? strings.steps.password.minLength 
    : undefined;
  
  const confirmError = touched.confirmPassword && formData.password !== formData.confirmPassword 
    ? strings.steps.password.mustMatch 
    : undefined;

  return (
    <div className="flex flex-col gap-4">
      <Input
        label={strings.steps.password.newPassword}
        type="password"
        placeholder={strings.steps.password.placeholder}
        value={formData.password}
        onChange={(value) => {
          updateFormData({ password: value });
          setTouched(prev => ({ ...prev, password: true }));
        }}
        error={passwordError}
        helperText={!passwordError ? strings.steps.password.minLength : undefined}
        required
      />
      <Input
        label={strings.steps.password.confirmPassword}
        type="password"
        placeholder={strings.steps.password.placeholder}
        value={formData.confirmPassword}
        onChange={(value) => {
          updateFormData({ confirmPassword: value });
          setTouched(prev => ({ ...prev, confirmPassword: true }));
        }}
        error={confirmError}
        helperText={!confirmError ? strings.steps.password.mustMatch : undefined}
        required
      />
    </div>
  );
};

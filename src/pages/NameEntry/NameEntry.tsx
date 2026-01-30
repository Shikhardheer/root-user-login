import React, { useState } from 'react';
import { Input } from '../../components';
import { useFormContext } from '../../hooks/useFormContext';
import { strings } from '../../constants/strings';

const validateName = (name: string): string | undefined => {
  if (!name.trim()) {
    return undefined; // Don't show error for empty field until blur
  }
  if (!/^[a-zA-Z\s]+$/.test(name)) {
    return 'Only letters and spaces are allowed';
  }
  if (name.trim().length < 2) {
    return 'Name must be at least 2 characters';
  }
  return undefined;
};

export const NameEntry: React.FC = () => {
  const { formData, updateFormData } = useFormContext();
  const [touched, setTouched] = useState({ firstName: false, lastName: false });

  const handleFirstNameChange = (value: string) => {
    // Only allow letters and spaces
    const sanitizedValue = value.replace(/[^a-zA-Z\s]/g, '');
    updateFormData({ firstName: sanitizedValue });
  };

  const handleLastNameChange = (value: string) => {
    // Only allow letters and spaces
    const sanitizedValue = value.replace(/[^a-zA-Z\s]/g, '');
    updateFormData({ lastName: sanitizedValue });
  };

  const firstNameError = touched.firstName ? validateName(formData.firstName) : undefined;
  const lastNameError = touched.lastName ? validateName(formData.lastName) : undefined;

  return (
    <div className="flex flex-col gap-4">
      <Input
        label={strings.steps.name.firstName}
        placeholder={strings.steps.name.firstNamePlaceholder}
        value={formData.firstName}
        onChange={handleFirstNameChange}
        onBlur={() => setTouched(prev => ({ ...prev, firstName: true }))}
        error={firstNameError}
        required
      />
      <Input
        label={strings.steps.name.lastName}
        placeholder={strings.steps.name.lastNamePlaceholder}
        value={formData.lastName}
        onChange={handleLastNameChange}
        onBlur={() => setTouched(prev => ({ ...prev, lastName: true }))}
        error={lastNameError}
        required
      />
    </div>
  );
};

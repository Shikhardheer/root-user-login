import React from 'react';
import { RadioCard } from '../../components';
import { useFormContext } from '../../hooks/useFormContext';
import { strings } from '../../constants/strings';
import { UserIcon, BuildingIcon } from '../../assets/icons';

export const AccountType: React.FC = () => {
  const { formData, updateFormData } = useFormContext();

  return (
    <div className="flex flex-col gap-4">
      <RadioCard
        icon={<UserIcon />}
        label={strings.accountTypes.personal}
        selected={formData.accountType === 'personal'}
        onClick={() => updateFormData({ accountType: 'personal' })}
      />
      <RadioCard
        icon={<BuildingIcon />}
        label={strings.accountTypes.business}
        selected={formData.accountType === 'business'}
        onClick={() => updateFormData({ accountType: 'business' })}
      />
    </div>
  );
};

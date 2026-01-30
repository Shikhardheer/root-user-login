import React, { useState } from 'react';
import { useFormContext } from '../../hooks/useFormContext';
import { CountryCodeSelect } from '../../components';
import { strings } from '../../constants/strings';
import type { Country } from '../../constants/strings';

export const PhoneEntry: React.FC = () => {
  const { formData, updateFormData } = useFormContext();
  const [selectedCountry, setSelectedCountry] = useState<Country>(strings.countries[0]);

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-[#8292A1]">
        {strings.steps.phone.label}<span className="text-red-500">*</span>
      </label>
      <div className="flex gap-3">
        <CountryCodeSelect 
          selectedCountry={selectedCountry} 
          onSelect={setSelectedCountry} 
        />
        <input
          type="tel"
          placeholder={strings.steps.phone.placeholder}
          value={formData.phone}
          onChange={(e) => updateFormData({ phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
          className="flex-1 h-12 px-4 py-6 bg-white border-1 border-[#729CF0] rounded-xl text-[#1F2937] text-base outline-none transition-colors focus:border-[#0D50DF] focus:ring-2 focus:ring-[#0D50DF]/10 placeholder:text-[#9CA3AF]"
        />
      </div>
    </div>
  );
};

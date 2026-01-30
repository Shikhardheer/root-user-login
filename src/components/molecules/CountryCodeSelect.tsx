import React, { useState, useRef, useEffect } from 'react';
import { strings } from '../../constants/strings';
import type { Country } from '../../constants/strings';
import { ChevronDownIcon } from '../../assets/icons';

interface CountryCodeSelectProps {
  selectedCountry: Country;
  onSelect: (country: Country) => void;
}

export const CountryCodeSelect: React.FC<CountryCodeSelectProps> = ({
  selectedCountry,
  onSelect,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCountrySelect = (country: Country) => {
    onSelect(country);
    setIsDropdownOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center gap-0.5 h-12 px-1 py-6 bg-white border-1 border-[#729CF0] rounded-xl cursor-pointer hover:border-[#CBD5E1] transition-colors"
      >
        <span className="text-xl">{selectedCountry.flag}</span>
        <span className="text-sm font-medium text-[#1F2937]">{selectedCountry.dialCode}</span>
        <ChevronDownIcon isOpen={isDropdownOpen} />
      </button>
      
      {isDropdownOpen && (
        <div className="absolute top-full left-0 mt-1 bg-white border border-[#E5E7EB] rounded-xl shadow-lg py-1 z-50 min-w-[200px]">
          {strings.countries.map((country) => (
            <button
              key={country.code}
              type="button"
              onClick={() => handleCountrySelect(country)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-gray-50 border-none bg-transparent cursor-pointer transition-colors ${
                selectedCountry.code === country.code ? 'bg-blue-50' : ''
              }`}
            >
              <span className="text-xl">{country.flag}</span>
              <span className="text-sm text-[#1F2937] flex-1">{country.name}</span>
              <span className="text-sm text-[#6B7280]">{country.dialCode}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

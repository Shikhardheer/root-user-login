import React, { useState } from 'react';
import { EyeIcon, EyeOffIcon } from '../../assets/icons';

interface InputProps {
  label?: string;
  type?: 'text' | 'password' | 'email' | 'tel';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  helperText?: string;
  required?: boolean;
  prefix?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  helperText,
  prefix,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const inputType = type === 'password' && showPassword ? 'text' : type;

  const handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-[#1F2937]">
          {label}
          {/* {required && <span className="text-[#EF4444] ml-0.5">*</span>} */}
        </label>
      )}
      <div
        className={`
          flex items-center gap-3 px-4 py-3 border-2 rounded-xl bg-white transition-all duration-200 border-[#729CF0]
          ${error ? 'border-[#EF4444]' : isFocused ? 'ring-2 ring-[#0D50DF]/10' : null}
        `}
      >
        {prefix && <div className="flex-shrink-0 text-[#6B7280]">{prefix}</div>}
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={handleBlur}
          className="flex-1 text-base text-[#1F2937] bg-transparent border-none outline-none placeholder:text-[#9CA3AF]"
        />
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-[#6B7280] hover:text-[#1F2937] bg-transparent border-none cursor-pointer p-0"
          >
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}
      </div>
      {(error || helperText) && (
        <p className={`text-xs ${error ? 'text-[#EF4444]' : 'text-[#6B7280]'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
};

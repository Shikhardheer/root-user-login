import React, { useRef } from 'react';

interface OTPInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  length?: number;
}

export const OTPInput: React.FC<OTPInputProps> = ({
  value,
  onChange,
  length = 4,
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, digit: string) => {
    if (!/^\d*$/.test(digit)) return;
    
    const newValue = [...value];
    newValue[index] = digit.slice(-1);
    onChange(newValue);

    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, length);
    if (!/^\d+$/.test(pastedData)) return;
    
    const newValue = [...value];
    pastedData.split('').forEach((digit, index) => {
      if (index < length) newValue[index] = digit;
    });
    onChange(newValue);
  };

  return (
    <div className="flex gap-4 justify-center">
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={(el) => { inputRefs.current[index] = el; }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={value[index] || ''}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          className="w-16 h-16 text-center text-xl font-semibold border-1 border-[#729CF0] rounded-lg bg-white text-[#1F2937] outline-none transition-all duration-200 focus:border-[#0D50DF] focus:ring-2 focus:ring-[#0D50DF]/10"
        />
      ))}
    </div>
  );
};

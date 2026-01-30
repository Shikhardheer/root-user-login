import React from 'react';
import { CheckIcon } from '../../assets/icons';

interface RadioCardProps {
  icon: React.ReactNode;
  label: string;
  selected?: boolean;
  onClick?: () => void;
}

export const RadioCard: React.FC<RadioCardProps> = ({
  icon,
  label,
  selected = false,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        w-full flex items-center gap-4 p-4 rounded-xl border-1 bg-white
        transition-all duration-200 cursor-pointer text-left shadow-lg\\sm
        ${selected 
          ? 'border-[#0D50DF] bg-white' 
          : 'border-[#E5E7EB] hover:border-[#CBD5E1]'
        }
      `}
    >
      <div className={`w-6 h-6 flex items-center justify-center ${selected ? 'text-[#0D50DF]' : 'text-[#6B7280]'}`}>
        {icon}
      </div>
      <span className="flex-1 text-base font-medium text-[#1F2937]">{label}</span>
      {selected && (
        <div className="w-6 h-6 rounded-full bg-[#0D50DF] flex items-center justify-center">
          <CheckIcon />
        </div>
      )}
    </button>
  );
};

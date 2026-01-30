import React from 'react';
import { SpinnerIcon } from '../../assets/icons';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline';
  onClick?: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  onClick,
  disabled = false,
  fullWidth = false,
  type = 'button',
  loading = false,
}) => {
  const baseClasses = 'px-8 py-3.5 rounded-full font-medium text-sm transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2';
  
  const variantClasses = {
    primary: 'bg-[#0D50DF] text-white hover:bg-[#0B45C0] active:bg-[#093BA8] border-2 border-[#0D50DF]',
    outline: 'bg-white border-2 border-[#D9E0E6] hover:bg-blue-50 active:bg-blue-100 text-[#0D50DF]',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variantClasses[variant]} ${widthClass}`}
    >
      {loading && <SpinnerIcon />}
      {loading ? 'Please wait...' : children}
    </button>
  );
};

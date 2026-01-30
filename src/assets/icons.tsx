import React from 'react';

interface IconProps {
  width?: number;
  height?: number;
  className?: string;
}

export const UserIcon: React.FC<IconProps> = ({ 
  width = 24, 
  height = 24, 
  className 
}) => (
  <svg 
    width={width} 
    height={height} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2"
    className={className}
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

export const BuildingIcon: React.FC<IconProps> = ({ 
  width = 24, 
  height = 24, 
  className 
}) => (
  <svg 
    width={width} 
    height={height} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
  </svg>
);

export const SuccessCheckIcon: React.FC<IconProps> = ({ 
  width = 64, 
  height = 64, 
  className 
}) => (
  <svg width={width} height={height} viewBox="0 0 64 64" fill="none" className={className}>
    <circle cx="32" cy="32" r="30" stroke="#4F6EF7" strokeWidth="3" fill="none"/>
    <path d="M20 32L28 40L44 24" stroke="#4F6EF7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

export const ShieldCheckIcon: React.FC<IconProps> = ({ 
  width = 16, 
  height = 16, 
  className 
}) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
    <path d="M8 1L2 4v4c0 4.5 3 6.5 6 8 3-1.5 6-3.5 6-8V4L8 1z"/>
    <path d="M5 8l2 2 4-4"/>
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ 
  width = 14, 
  height = 14, 
  className 
}) => (
  <svg width={width} height={height} viewBox="0 0 14 14" fill="none" className={className}>
    <path d="M11.6666 3.5L5.24992 9.91667L2.33325 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps & { isOpen?: boolean }> = ({ 
  width = 12, 
  height = 12, 
  className,
  isOpen = false
}) => (
  <svg 
    width={width} 
    height={height} 
    viewBox="0 0 12 12" 
    fill="none" 
    className={`transition-transform ${isOpen ? 'rotate-180' : ''} ${className || ''}`}
  >
    <path d="M3 4.5L6 7.5L9 4.5" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const EyeIcon: React.FC<IconProps> = ({ 
  width = 20, 
  height = 20, 
  className 
}) => (
  <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

export const EyeOffIcon: React.FC<IconProps> = ({ 
  width = 20, 
  height = 20, 
  className 
}) => (
  <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);

export const SpinnerIcon: React.FC<IconProps> = ({ 
  className 
}) => (
  <svg 
    className={`animate-spin h-4 w-4 ${className || ''}`}
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24"
  >
    <circle 
      className="opacity-25" 
      cx="12" 
      cy="12" 
      r="10" 
      stroke="currentColor" 
      strokeWidth="4"
    />
    <path 
      className="opacity-75" 
      fill="currentColor" 
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
);

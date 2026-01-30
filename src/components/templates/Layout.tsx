import React from 'react';
import groupImage from '../../assets/group.png';
import { strings } from '../../constants/strings';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA]">
      <div className="hidden lg:flex flex-1 flex-col justify-center py-8 px-8 xl:px-16">
        <div className="max-w-lg">
          <p className="text-sm text-[#6B7280] mb-3 font-normal">{strings.layout.tagline}</p>
          <h1 className="text-2xl lg:text-3xl xl:text-[32px] font-bold text-[#1F2937] leading-tight mb-3">
            {strings.layout.heading}
          </h1>
          <p className="text-sm text-[#6B7280] font-normal mb-8">
            {strings.layout.subheading}
          </p>
          <img 
            src={groupImage} 
            alt="Account creation illustration" 
            className="w-full max-w-md xl:max-w-lg"
          />
        </div>
      </div>
      
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {children}
      </div>
    </div>
  );
};

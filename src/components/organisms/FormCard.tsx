import React, { useState } from 'react';
import { Button } from '../atoms/Button';
import { ProgressBar } from '../atoms/ProgressBar';
import { strings } from '../../constants/strings';

interface FormCardProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  boldText?: string;
  onBack?: () => void;
  onContinue?: () => void;
  continueDisabled?: boolean;
  continueText?: string;
  showBack?: boolean;
  progressStep?: number;
}

export const FormCard: React.FC<FormCardProps> = ({
  children,
  title,
  subtitle,
  boldText,
  onBack,
  onContinue,
  continueDisabled = false,
  continueText = strings.buttons.continue,
  showBack = true,
  progressStep = 0,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleContinue = () => {
    if (onContinue && !isLoading) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        onContinue();
      }, 2000);
    }
  };

  const renderTitle = () => {
    const lines = title.split('\n');
    
    return lines.map((line, index) => {
      let content: React.ReactNode = line;
      if (boldText && line.includes(boldText)) {
        const parts = line.split(boldText);
        content = (
          <>
            {parts[0]}<span className="font-semibold">{boldText}</span>{parts[1]}
          </>
        );
      }
      
      return (
        <React.Fragment key={index}>
          {content}
          {index < lines.length - 1 && <br />}
        </React.Fragment>
      );
    });
  };

  return (
    <div className="w-full max-w-[520px] lg:max-w-[600px] xl:max-w-[708px] bg-white rounded-2xl shadow-sm border border-[#E5E7EB]/50 p-6 sm:p-8 lg:py-10 lg:px-12 xl:px-16 flex flex-col">
      {progressStep > 0 && <ProgressBar currentStep={progressStep} />}
      
      <div className='flex justify-between lg:h-[595px] flex-col'>
        <div className="flex-1">
          <div className="mb-6 lg:mb-8">
            <h2 className="text-[24px] sm:text-xl text-[#1F2937] leading-relaxed font-normal">
              {renderTitle()}
            </h2>
            {subtitle && <p className="text-sm text-[#6B7280] mt-12">{subtitle}</p>}
          </div>
          
          <div>
            {children}
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 lg:mt-12">
          {showBack && (
            <Button variant="outline" onClick={onBack} disabled={isLoading} fullWidth>
              {strings.buttons.back}
            </Button>
          )}
          {onContinue && (
            <Button 
              variant="primary" 
              onClick={handleContinue}
              disabled={continueDisabled}
              loading={isLoading}
              fullWidth
            >
              {continueText}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

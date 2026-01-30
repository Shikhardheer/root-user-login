interface ProgressBarProps {
  currentStep: number;
  totalSteps?: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps = 4 }) => {
  return (
    <div className="flex w-full rounded-full -mt-12 mb-8">
      {Array.from({ length: totalSteps }, (_, index) => (
        <div
          key={index}
          className={`flex-1 h-1 transition-colors duration-300 ${
            index < currentStep ? 'bg-[#0D50DF]' : 'bg-[#E5E7EB]'
          }`}
        />
      ))}
    </div>
  );
};

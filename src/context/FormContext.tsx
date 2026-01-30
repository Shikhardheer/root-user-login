import React, { useState, type ReactNode } from 'react';
import { FormContext, type Step } from './FormContextTypes';

interface FormData {
  accountType: 'personal' | 'business' | '';
  countryCode: string;
  phone: string;
  otp: string[];
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const initialFormData: FormData = {
  accountType: '',
  countryCode: '+91',
  phone: '',
  otp: ['', '', '', ''],
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  
  confirmPassword: '', 
};

const stepOrder: Step[] = ['accountType', 'phone', 'otp', 'name', 'password', 'success'];

export const FormProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [currentStep, setCurrentStep] = useState<Step>('accountType');

  const updateFormData = (data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const goToStep = (step: Step) => {
    setCurrentStep(step);
  };

  const goNext = () => {
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex < stepOrder.length - 1) {
      setCurrentStep(stepOrder[currentIndex + 1]);
    }
  };

  const goBack = () => {
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1]);
    }
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setCurrentStep('accountType');
  };

  const getStepNumber = () => {
    return stepOrder.indexOf(currentStep);
  };

  return (
    <FormContext.Provider value={{ 
      formData, 
      currentStep, 
      updateFormData, 
      goToStep, 
      goNext, 
      goBack, 
      resetForm,
      getStepNumber 
    }}>
      {children}
    </FormContext.Provider>
  );
};

import { createContext } from 'react';

export type Step = 'accountType' | 'phone' | 'otp' | 'name' | 'password' | 'success';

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

export interface FormContextType {
    formData: FormData;
    currentStep: Step;
    updateFormData: (data: Partial<FormData>) => void;
    goToStep: (step: Step) => void;
    goNext: () => void;
    goBack: () => void;
    resetForm: () => void;
    getStepNumber: () => number;
}

export const FormContext = createContext<FormContextType | undefined>(undefined);

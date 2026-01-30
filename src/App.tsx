import { FormProvider } from './context/FormContext';
import { useFormContext } from './hooks/useFormContext';
import { Layout, FormCard } from './components';
import { AccountType } from './pages/AccountType/AccountType';
import { PhoneEntry } from './pages/PhoneEntry/PhoneEntry';
import { OTPVerification } from './pages/OTPVerification/OTPVerification';
import { NameEntry } from './pages/NameEntry/NameEntry';
import { PasswordCreation } from './pages/PasswordCreation/PasswordCreation';
import { Success } from './pages/Success/Success';
import { strings } from './constants/strings';
import './index.css';

const stepConfig: Record<string, {
  title: string;
  boldText?: string;
  subtitle?: string;
  progressStep: number;
  showBack: boolean;
}> = {
  accountType: {
    title: strings.steps.accountType.title,
    boldText: strings.steps.accountType.boldText,
    progressStep: 0,
    showBack: true,
  },
  phone: {
    title: strings.steps.phone.title,
    progressStep: 1,
    showBack: true,
  },
  otp: {
    title: strings.steps.otp.title,
    progressStep: 2,
    showBack: true,
  },
  name: {
    title: strings.steps.name.title,
    progressStep: 3,
    showBack: true,
  },
  password: {
    title: strings.steps.password.title,
    progressStep: 4,
    showBack: true,
  },
};

function AppContent() {
  const { currentStep, goBack, goNext, formData } = useFormContext();

  if (currentStep === 'success') {
    return <Success />;
  }

  const config = stepConfig[currentStep] || stepConfig.accountType;

  const isContinueDisabled = () => {
    switch (currentStep) {
      case 'accountType':
        return !formData.accountType;
      case 'phone':
        return formData.phone.length < 10;
      case 'otp':
        return !formData.otp.every(digit => digit !== '');
      case 'name':
        return !formData.firstName || !formData.lastName;
      case 'password':
        return formData.password.length < 6 || formData.password !== formData.confirmPassword;
      default:
        return false;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'accountType':
        return <AccountType />;
      case 'phone':
        return <PhoneEntry />;
      case 'otp':
        return <OTPVerification />;
      case 'name':
        return <NameEntry />;
      case 'password':
        return <PasswordCreation />;
      default:
        return <AccountType />;
    }
  };

  return (
    <Layout>
      <FormCard
        title={config.title}
        boldText={config.boldText}
        subtitle={config.subtitle}
        progressStep={config.progressStep}
        showBack={config.showBack}
        onBack={config.showBack ? goBack : undefined}
        onContinue={goNext}
        continueDisabled={isContinueDisabled()}
      >
        {renderStepContent()}
      </FormCard>
    </Layout>
  );
}

function App() {
  return (
    <FormProvider>
      <AppContent />
    </FormProvider>
  );
}

export default App;

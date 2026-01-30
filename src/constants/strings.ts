
export const strings = {
    layout: {
        tagline: "Let's get started",
        heading: 'Create your account',
        subheading: 'Follow the steps to create your account',
    },

    steps: {
        accountType: {
            title: 'To join us tell us what type of account\nyou are opening',
            boldText: 'what type of account',
        },
        phone: {
            title: 'OTP Verification',
            label: 'Mobile Number',
            placeholder: 'Enter phone number',
        },
        otp: {
            title: 'OTP Verification',
            subtitle: 'An OTP has been sent to your mobile number',
            didNotReceive: 'Did not receive OTP?',
            resend: 'Resend OTP',
            resendIn: 'Resend in',
        },
        name: {
            title: "What's your name?",
            firstName: 'First Name',
            lastName: 'Last Name',
            firstNamePlaceholder: 'John',
            lastNamePlaceholder: 'Doe',
        },
        password: {
            title: 'Create Password for your account',
            newPassword: 'Enter new password',
            confirmPassword: 'Confirm password',
            placeholder: '••••••••',
            minLength: 'Must be at least 6 characters',
            mustMatch: 'Both passwords must match',
        },
        success: {
            title: 'Account Created Successfully!',
            subtitle: 'Your account has been set up',
        },
    },

    buttons: {
        continue: 'Continue',
        back: 'Back',
    },

    accountTypes: {
        personal: 'Personal',
        business: 'Business',
    },

    countries: [
        { code: 'IN', name: 'India', dialCode: '+91', flag: '🇮🇳' },
        { code: 'US', name: 'United States', dialCode: '+1', flag: '🇺🇸' },
        { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: '🇬🇧' },
        { code: 'AE', name: 'UAE', dialCode: '+971', flag: '🇦🇪' },
    ],

    validation: {
        required: 'This field is required',
        invalidPhone: 'Please enter a valid phone number',
        passwordMinLength: 'Password must be at least 6 characters',
        passwordMismatch: 'Passwords do not match',
    },
};

export type Country = typeof strings.countries[0];

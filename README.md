# Root User Login

A multi-step user registration flow built with React, TypeScript, and Vite.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** for fast development
- **Tailwind CSS** for styling

## Project Structure (Atomic Design)

```
src/
├── assets/           # SVG icons as React components
├── components/
│   ├── atoms/        # Basic building blocks (Button, Input, ProgressBar)
│   ├── molecules/    # Combinations of atoms (RadioCard, OTPInput, CountryCodeSelect)
│   ├── organisms/    # Complex sections (FormCard)
│   └── templates/    # Page layouts (Layout)
├── pages/            # Step-specific content (AccountType, PhoneEntry, OTPVerification, etc.)
├── context/          # Global state management (FormContext)
├── hooks/            # Custom hooks (useFormContext)
└── constants/        # Strings and configurations
```

## Component Hierarchy

- **Atoms**: Smallest reusable components (`Button`, `Input`, `ProgressBar`)
- **Molecules**: Composed of atoms (`RadioCard`, `OTPInput`, `CountryCodeSelect`)
- **Organisms**: Complex UI sections (`FormCard`)
- **Templates**: Page-level layouts (`Layout`)
- **Pages**: Feature-specific components for each registration step

## Features

- Multi-step registration form with progress tracking
- Form validation with real-time feedback
- Loading states with 2-second delay
- Centralized SVG icons in assets
- Responsive design

## Getting Started

```bash
npm install
npm run dev
```

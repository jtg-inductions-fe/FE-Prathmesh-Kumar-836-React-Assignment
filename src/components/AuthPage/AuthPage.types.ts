import type { FormEvent, ReactNode } from 'react';
import type { Control } from 'react-hook-form';

import type { LoginFormValues, SignupFormValues } from '@slices';

export type AuthTab = 'signup' | 'login';

export type AuthPageProps = {
    header: ReactNode;
    activeTab: AuthTab;
    showPassword: boolean;
    isSubmitting?: boolean;
    loginControl: Control<LoginFormValues>;
    signupControl: Control<SignupFormValues>;
    onTabChange: (tab: AuthTab) => void;
    onTogglePassword: () => void;
    onLoginSubmit: (event: FormEvent<HTMLFormElement>) => void;
    onSignupSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

import type { FormEvent, ReactNode } from 'react';
import type { Control } from 'react-hook-form';

import type { LoginFormValues, SignupFormValues } from '@features';

export type AuthTab = 'signup' | 'login';

export interface AuthPageProps {
    header: ReactNode;
    activeTab: AuthTab;
    showPassword: boolean;
    loginControl: Control<LoginFormValues>;
    signupControl: Control<SignupFormValues>;
    onTabChange: (tab: AuthTab) => void;
    onTogglePassword: () => void;
    onLoginSubmit: (event: FormEvent<HTMLFormElement>) => void;
    onSignupSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

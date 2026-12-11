import { useState } from 'react';

import type { FormEvent } from 'react';
import { useForm } from 'react-hook-form';

import type { AuthTab } from '@components';
import { AuthPage } from '@components';
import type { LoginFormValues, SignupFormValues } from '@features';
import { loginSchema, signupSchema } from '@features';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAppSelector } from '@store';

import { HeaderContainer } from '../Header';

/**
 * Smart authentication page container managing RHF + Zod forms, tab state, and password visibility.
 */
export const AuthPageContainer = () => {
    const isAuthenticated = useAppSelector(
        (state) => state.auth.isAuthenticated,
    );

    const [activeTab, setActiveTab] = useState<AuthTab>('signup');
    const [showPassword, setShowPassword] = useState(false);

    const loginForm = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onTouched',
    });

    const signupForm = useForm<SignupFormValues>({
        resolver: zodResolver(signupSchema),
        defaultValues: {
            role: 'customer',
            firstName: '',
            lastName: '',
            email: '',
            password: '',
        },
        mode: 'onTouched',
    });

    const handleTabChange = (nextTab: AuthTab) => {
        setActiveTab(nextTab);
        setShowPassword(false);
        loginForm.reset();
        signupForm.reset();
    };

    const handleTogglePassword = () => {
        setShowPassword((prev) => !prev);
    };

    const handleLoginValid = () => {};

    const handleSignupValid = () => {};

    const handleLoginSubmit = (event: FormEvent<HTMLFormElement>) => {
        void loginForm.handleSubmit(handleLoginValid)(event);
    };

    const handleSignupSubmit = (event: FormEvent<HTMLFormElement>) => {
        void signupForm.handleSubmit(handleSignupValid)(event);
    };

    return (
        <AuthPage
            header={<HeaderContainer isAuthenticated={isAuthenticated} />}
            activeTab={activeTab}
            showPassword={showPassword}
            loginControl={loginForm.control}
            signupControl={signupForm.control}
            onTabChange={handleTabChange}
            onTogglePassword={handleTogglePassword}
            onLoginSubmit={handleLoginSubmit}
            onSignupSubmit={handleSignupSubmit}
        />
    );
};

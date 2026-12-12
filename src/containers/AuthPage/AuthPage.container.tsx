import { useState } from 'react';

import type { FormEvent } from 'react';
import { useForm } from 'react-hook-form';

import type { AuthTab } from '@components';
import { AuthPage } from '@components';
import type { AuthUser, LoginFormValues, SignupFormValues } from '@features';
import {
    loginSchema,
    loginSuccess,
    signupSchema,
    signupSuccess,
} from '@features';
import { zodResolver } from '@hookform/resolvers/zod';
import { showNotification, useAppDispatch, useAppSelector } from '@store';

import { HeaderContainer } from '../Header';

/**
 * Smart authentication page container managing RHF + Zod forms, tab state, and password visibility.
 */
export const AuthPageContainer = () => {
    const dispatch = useAppDispatch();
    const { isAuthenticated, users } = useAppSelector((state) => state.auth);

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

    const handleLoginValid = (values: LoginFormValues) => {
        const normalizedEmail = values.email.trim().toLowerCase();
        const existingUser = users.find(
            (user) => user.email.toLowerCase() === normalizedEmail,
        );

        if (!existingUser) {
            loginForm.setError('email', {
                type: 'manual',
                message:
                    'No account found with this email. Please sign up first.',
            });
            dispatch(
                showNotification({
                    message: 'Account not found. Please sign up first.',
                    severity: 'error',
                }),
            );
            return;
        }

        dispatch(loginSuccess(existingUser));
        dispatch(
            showNotification({
                message: `Welcome back, ${existingUser.name}!`,
                severity: 'success',
            }),
        );
    };

    const handleSignupValid = (values: SignupFormValues) => {
        const normalizedEmail = values.email.trim().toLowerCase();
        const emailExists = users.some(
            (user) => user.email.toLowerCase() === normalizedEmail,
        );

        if (emailExists) {
            signupForm.setError('email', {
                type: 'manual',
                message: 'An account with this email already exists',
            });
            dispatch(
                showNotification({
                    message: 'Email is already registered. Try logging in.',
                    severity: 'error',
                }),
            );
            return;
        }

        const newUser: AuthUser = {
            id: crypto.randomUUID(),
            name: `${values.firstName.trim()} ${values.lastName.trim()}`,
            email: normalizedEmail,
            role: values.role,
            createdAt: new Date().toISOString(),
        };

        dispatch(signupSuccess(newUser));
        dispatch(
            showNotification({
                message: `Account created! Welcome, ${newUser.name}.`,
                severity: 'success',
            }),
        );
    };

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

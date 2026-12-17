import { useState } from 'react';

import type { FormEvent } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import type { AuthTab } from '@components';
import { AuthPage } from '@components';
import type { AuthUser, LoginFormValues, SignupFormValues } from '@features';
import {
    loginSchema,
    loginSuccess,
    saveUserCredential,
    signupSchema,
    signupSuccess,
    verifyUserCredential,
} from '@features';
import { showNotification, useAppDispatch, useAppSelector } from '@store';
import { getFirstWord } from '@utils';

import { AUTH_MESSAGES } from './AuthPage.constants';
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

    const handleLoginValid = async (values: LoginFormValues) => {
        const normalizedEmail = values.email.trim().toLowerCase();
        const existingUser = users.find(
            (user) => user.email.toLowerCase() === normalizedEmail,
        );

        if (!existingUser) {
            loginForm.setError('email', {
                type: 'manual',
                message: AUTH_MESSAGES.LOGIN.ACCOUNT_NOT_FOUND_FIELD,
            });
            dispatch(
                showNotification({
                    message: AUTH_MESSAGES.LOGIN.ACCOUNT_NOT_FOUND_TOAST,
                    severity: 'error',
                }),
            );
            return;
        }

        const isPasswordValid = await verifyUserCredential(
            normalizedEmail,
            values.password,
        );

        if (!isPasswordValid) {
            loginForm.setError('password', {
                type: 'manual',
                message: AUTH_MESSAGES.LOGIN.INVALID_PASSWORD_FIELD,
            });
            dispatch(
                showNotification({
                    message: AUTH_MESSAGES.LOGIN.INVALID_PASSWORD_TOAST,
                    severity: 'error',
                }),
            );
            return;
        }

        dispatch(loginSuccess(existingUser));
        dispatch(
            showNotification({
                message: AUTH_MESSAGES.LOGIN.SUCCESS(
                    getFirstWord(existingUser.name),
                ),
                severity: 'success',
            }),
        );
    };

    const handleSignupValid = async (values: SignupFormValues) => {
        const normalizedEmail = values.email.trim().toLowerCase();
        const emailExists = users.some(
            (user) => user.email.toLowerCase() === normalizedEmail,
        );

        if (emailExists) {
            signupForm.setError('email', {
                type: 'manual',
                message: AUTH_MESSAGES.SIGNUP.EMAIL_EXISTS_FIELD,
            });
            dispatch(
                showNotification({
                    message: AUTH_MESSAGES.SIGNUP.EMAIL_EXISTS_TOAST,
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

        await saveUserCredential(normalizedEmail, values.password);
        dispatch(signupSuccess(newUser));
        dispatch(
            showNotification({
                message: AUTH_MESSAGES.SIGNUP.SUCCESS(
                    getFirstWord(newUser.name),
                ),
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

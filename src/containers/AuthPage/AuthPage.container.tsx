import { type FormEvent, useState } from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import type { AuthTab } from '@components';
import { AuthPage } from '@components';
import { useAppDispatch } from '@hooks';
import { useCreateUserMutation, useLazyGetUsersByEmailQuery } from '@services';
import {
    type AuthUser,
    hashUserPassword,
    type LoginFormValues,
    loginSchema,
    loginSuccess,
    showNotification,
    type SignupFormValues,
    signupSchema,
    signupSuccess,
    type User,
    verifyUserPassword,
} from '@slices';
import { getFirstWord } from '@utils';

import { AUTH_MESSAGES } from './AuthPage.constants';
import { HeaderContainer } from '../Header';

const toAuthUser = ({ id, name, email, role, createdAt }: User): AuthUser => ({
    id,
    name,
    email,
    role,
    createdAt,
});

/**
 * Smart authentication page container managing RHF + Zod forms, tab state, and password visibility.
 */
export const AuthPageContainer = () => {
    const dispatch = useAppDispatch();
    const [triggerGetUsersByEmail] = useLazyGetUsersByEmailQuery();
    const [createUser] = useCreateUserMutation();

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

    const showRequestError = () => {
        dispatch(
            showNotification({
                message: AUTH_MESSAGES.REQUEST_ERROR,
                severity: 'error',
            }),
        );
    };

    const handleLoginValid = async (values: LoginFormValues) => {
        const normalizedEmail = values.email.trim().toLowerCase();

        try {
            const matchingUsers = await triggerGetUsersByEmail(
                normalizedEmail,
                false,
            ).unwrap();
            const existingUser = matchingUsers.find(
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

            const isPasswordValid = await verifyUserPassword(
                normalizedEmail,
                values.password,
                existingUser.password,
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

            dispatch(loginSuccess(toAuthUser(existingUser)));
            dispatch(
                showNotification({
                    message: AUTH_MESSAGES.LOGIN.SUCCESS(
                        getFirstWord(existingUser.name),
                    ),
                    severity: 'success',
                }),
            );
        } catch {
            showRequestError();
        }
    };

    const handleSignupValid = async (values: SignupFormValues) => {
        const normalizedEmail = values.email.trim().toLowerCase();

        try {
            const matchingUsers = await triggerGetUsersByEmail(
                normalizedEmail,
                false,
            ).unwrap();

            if (
                matchingUsers.some(
                    (user) => user.email.toLowerCase() === normalizedEmail,
                )
            ) {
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

            const newAuthUser: AuthUser = {
                id: crypto.randomUUID(),
                name: `${values.firstName.trim()} ${values.lastName.trim()}`,
                email: normalizedEmail,
                role: values.role,
                createdAt: new Date().toISOString(),
            };
            const passwordDigest = await hashUserPassword(
                normalizedEmail,
                values.password,
            );

            await createUser({
                ...newAuthUser,
                password: passwordDigest,
            }).unwrap();

            dispatch(signupSuccess(newAuthUser));
            dispatch(
                showNotification({
                    message: AUTH_MESSAGES.SIGNUP.SUCCESS(
                        getFirstWord(newAuthUser.name),
                    ),
                    severity: 'success',
                }),
            );
        } catch {
            showRequestError();
        }
    };

    const handleLoginSubmit = (event: FormEvent<HTMLFormElement>) => {
        void loginForm.handleSubmit(handleLoginValid)(event);
    };

    const handleSignupSubmit = (event: FormEvent<HTMLFormElement>) => {
        void signupForm.handleSubmit(handleSignupValid)(event);
    };

    return (
        <AuthPage
            header={<HeaderContainer />}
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

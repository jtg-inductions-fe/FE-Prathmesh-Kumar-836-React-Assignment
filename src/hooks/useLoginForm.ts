import { type FormEvent, useRef } from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { useAppDispatch } from '@hooks';
import { useLazyGetUsersByEmailQuery } from '@services';
import {
    type LoginFormValues,
    loginSchema,
    loginSuccess,
    showNotification,
    verifyUserPassword,
} from '@slices';
import { getFirstWord } from '@utils';

import { findUserByEmail, normalizeEmail, toAuthUser } from './authForm.hooks';
import { AUTH_MESSAGES } from '../containers/AuthPage/AuthPage.constants';

/**
 * Encapsulates login form state, credential verification, and duplicate-submit protection.
 */
export const useLoginForm = () => {
    const dispatch = useAppDispatch();
    const [triggerGetUsersByEmail] = useLazyGetUsersByEmailQuery();
    const isSubmittingRef = useRef(false);

    const loginForm = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onTouched',
    });

    const handleLoginValid = async (values: LoginFormValues) => {
        if (isSubmittingRef.current) {
            return;
        }

        isSubmittingRef.current = true;
        const normalizedEmail = normalizeEmail(values.email);

        try {
            const existingUser = await findUserByEmail(
                triggerGetUsersByEmail,
                normalizedEmail,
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
            dispatch(
                showNotification({
                    message: AUTH_MESSAGES.REQUEST_ERROR,
                    severity: 'error',
                }),
            );
        } finally {
            isSubmittingRef.current = false;
        }
    };

    const handleLoginSubmit = (event: FormEvent<HTMLFormElement>) => {
        void loginForm.handleSubmit(handleLoginValid)(event);
    };

    return {
        control: loginForm.control,
        isSubmitting: loginForm.formState.isSubmitting,
        reset: loginForm.reset,
        handleSubmit: handleLoginSubmit,
    };
};

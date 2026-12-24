import { type FormEvent, useRef } from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { useLazyGetUsersByEmailQuery } from '@services';
import {
    findUserByEmail,
    type LoginFormValues,
    loginSchema,
    loginSuccess,
    normalizeEmail,
    showNotification,
    toAuthUser,
    verifyUserPassword,
} from '@slices';
import { getFirstWord } from '@utils';

import { useAppDispatch } from './store.hooks';

type LoginFormMessages = {
    ACCOUNT_NOT_FOUND_FIELD: string;
    ACCOUNT_NOT_FOUND_TOAST: string;
    INVALID_PASSWORD_FIELD: string;
    INVALID_PASSWORD_TOAST: string;
    SUCCESS: (name: string) => string;
    REQUEST_ERROR: string;
};

/**
 * Encapsulates login form state, credential verification, and duplicate-submit protection.
 */
export const useLoginForm = (messages: LoginFormMessages) => {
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
            const matchingUsers = await triggerGetUsersByEmail(
                normalizedEmail,
                false,
            ).unwrap();
            const existingUser = findUserByEmail(
                matchingUsers,
                normalizedEmail,
            );

            if (!existingUser) {
                loginForm.setError('email', {
                    type: 'manual',
                    message: messages.ACCOUNT_NOT_FOUND_FIELD,
                });
                dispatch(
                    showNotification({
                        message: messages.ACCOUNT_NOT_FOUND_TOAST,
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
                    message: messages.INVALID_PASSWORD_FIELD,
                });
                dispatch(
                    showNotification({
                        message: messages.INVALID_PASSWORD_TOAST,
                        severity: 'error',
                    }),
                );
                return;
            }

            dispatch(loginSuccess(toAuthUser(existingUser)));
            dispatch(
                showNotification({
                    message: messages.SUCCESS(getFirstWord(existingUser.name)),
                    severity: 'success',
                }),
            );
        } catch {
            dispatch(
                showNotification({
                    message: messages.REQUEST_ERROR,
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

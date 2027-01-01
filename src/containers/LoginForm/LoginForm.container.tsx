import { type FormEvent, useEffect, useRef } from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button, Stack } from '@mui/material';

import { FormTextField } from '@components';
import { useAppDispatch } from '@hooks';
import { useLazyGetUsersByEmailQuery } from '@services';
import {
    findUserByEmail,
    loginSuccess,
    showNotification,
    toAuthUser,
} from '@slices';
import { getFirstWord, normalizeEmail, verifyUserPassword } from '@utils';

import { LOGIN_FORM_MESSAGES, LOGIN_FORM_TEXT } from './LoginForm.constants';
import { type LoginFormValues, loginSchema } from './LoginForm.schemas';
import type { LoginFormContainerProps } from './LoginForm.types';

/**
 * Connected login form container managing credentials validation and submission.
 */
export const LoginFormContainer = ({
    handleSubmittingChange,
}: LoginFormContainerProps) => {
    // Hooks
    const dispatch = useAppDispatch();
    const [fetchGetUsersByEmail] = useLazyGetUsersByEmailQuery();
    const isSubmittingRef = useRef(false);
    const {
        control,
        formState: { isSubmitting },
        setError,
        handleSubmit,
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onTouched',
    });

    // Effects
    useEffect(() => {
        handleSubmittingChange?.(isSubmitting);

        return () => {
            handleSubmittingChange?.(false);
        };
    }, [isSubmitting, handleSubmittingChange]);

    // Handlers
    const handleLoginValid = async (values: LoginFormValues) => {
        if (isSubmittingRef.current) {
            return;
        }

        isSubmittingRef.current = true;
        const normalizedEmail = normalizeEmail(values.email);

        try {
            const matchingUsers = await fetchGetUsersByEmail(
                normalizedEmail,
                false,
            ).unwrap();
            const existingUser = findUserByEmail(
                matchingUsers,
                normalizedEmail,
            );

            if (!existingUser) {
                setError('email', {
                    type: 'manual',
                    message: LOGIN_FORM_MESSAGES.ACCOUNT_NOT_FOUND_FIELD,
                });
                dispatch(
                    showNotification({
                        message: LOGIN_FORM_MESSAGES.ACCOUNT_NOT_FOUND_TOAST,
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
                setError('password', {
                    type: 'manual',
                    message: LOGIN_FORM_MESSAGES.INVALID_PASSWORD_FIELD,
                });
                dispatch(
                    showNotification({
                        message: LOGIN_FORM_MESSAGES.INVALID_PASSWORD_TOAST,
                        severity: 'error',
                    }),
                );
                return;
            }

            dispatch(loginSuccess(toAuthUser(existingUser)));
            dispatch(
                showNotification({
                    message: LOGIN_FORM_MESSAGES.SUCCESS(
                        getFirstWord(existingUser.name),
                    ),
                    severity: 'success',
                }),
            );
        } catch (error) {
            dispatch(
                showNotification({
                    message:
                        error instanceof Error
                            ? LOGIN_FORM_MESSAGES.CRYPTO_UNAVAILABLE
                            : LOGIN_FORM_MESSAGES.REQUEST_ERROR,
                    severity: 'error',
                }),
            );
        } finally {
            isSubmittingRef.current = false;
        }
    };

    const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
        void handleSubmit(handleLoginValid)(event);
    };

    return (
        <Stack
            component="form"
            noValidate
            onSubmit={handleFormSubmit}
            spacing={2.5}
            flex={1}
        >
            <FormTextField
                name="email"
                control={control}
                label={LOGIN_FORM_TEXT.EMAIL_LABEL}
                type="email"
                autoComplete="email"
                disabled={isSubmitting}
                required
                fullWidth
            />

            <FormTextField
                name="password"
                control={control}
                label={LOGIN_FORM_TEXT.PASSWORD_LABEL}
                type="password"
                autoComplete="current-password"
                disabled={isSubmitting}
                required
                fullWidth
            />

            <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={isSubmitting}
                fullWidth
            >
                {LOGIN_FORM_TEXT.SUBMIT_LABEL}
            </Button>
        </Stack>
    );
};

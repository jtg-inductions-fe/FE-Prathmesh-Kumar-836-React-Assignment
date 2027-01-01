import { type FormEvent, useEffect, useRef } from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button, Stack } from '@mui/material';

import { FormTextField } from '@components';
import { useAppDispatch } from '@hooks';
import { useCreateUserMutation, useLazyGetUsersByEmailQuery } from '@services';
import {
    type AuthUser,
    findUserByEmail,
    showNotification,
    signupSuccess,
    toAuthUser,
} from '@slices';
import { getFirstWord, hashUserPassword, normalizeEmail } from '@utils';

import { SIGNUP_FORM_MESSAGES, SIGNUP_FORM_TEXT } from './SignupForm.constants';
import { type SignupFormValues, signupSchema } from './SignupForm.schemas';
import type { SignupFormContainerProps } from './SignupForm.types';
import { RoleSelectorContainer } from '../RoleSelector';

/**
 * Connected sign-up form container managing role selection, validation, and submission.
 */
export const SignupFormContainer = ({
    handleSubmittingChange,
}: SignupFormContainerProps) => {
    // Hooks
    const dispatch = useAppDispatch();
    const [fetchGetUsersByEmail] = useLazyGetUsersByEmailQuery();
    const [createUser] = useCreateUserMutation();
    const isSubmittingRef = useRef(false);
    const {
        control,
        formState: { isSubmitting },
        setError,
        handleSubmit,
    } = useForm<SignupFormValues>({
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

    // Effects
    useEffect(() => {
        handleSubmittingChange?.(isSubmitting);

        return () => {
            handleSubmittingChange?.(false);
        };
    }, [isSubmitting, handleSubmittingChange]);

    // Handlers
    const handleSignupValid = async (values: SignupFormValues) => {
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

            if (existingUser) {
                setError('email', {
                    type: 'manual',
                    message: SIGNUP_FORM_MESSAGES.EMAIL_EXISTS_FIELD,
                });
                dispatch(
                    showNotification({
                        message: SIGNUP_FORM_MESSAGES.EMAIL_EXISTS_TOAST,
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

            const createdUser = await createUser({
                ...newAuthUser,
                password: passwordDigest,
            }).unwrap();

            dispatch(signupSuccess(toAuthUser(createdUser)));
            dispatch(
                showNotification({
                    message: SIGNUP_FORM_MESSAGES.SUCCESS(
                        getFirstWord(createdUser.name),
                    ),
                    severity: 'success',
                }),
            );
        } catch (error) {
            dispatch(
                showNotification({
                    message:
                        error instanceof Error
                            ? SIGNUP_FORM_MESSAGES.CRYPTO_UNAVAILABLE
                            : SIGNUP_FORM_MESSAGES.REQUEST_ERROR,
                    severity: 'error',
                }),
            );
        } finally {
            isSubmittingRef.current = false;
        }
    };

    const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
        void handleSubmit(handleSignupValid)(event);
    };

    return (
        <Stack
            component="form"
            noValidate
            onSubmit={handleFormSubmit}
            spacing={2.5}
            flex={1}
        >
            <RoleSelectorContainer control={control} disabled={isSubmitting} />

            <FormTextField
                name="firstName"
                control={control}
                label={SIGNUP_FORM_TEXT.FIRST_NAME_LABEL}
                autoComplete="given-name"
                disabled={isSubmitting}
                required
                fullWidth
            />

            <FormTextField
                name="lastName"
                control={control}
                label={SIGNUP_FORM_TEXT.LAST_NAME_LABEL}
                autoComplete="family-name"
                disabled={isSubmitting}
                required
                fullWidth
            />

            <FormTextField
                name="email"
                control={control}
                label={SIGNUP_FORM_TEXT.EMAIL_LABEL}
                type="email"
                autoComplete="email"
                disabled={isSubmitting}
                required
                fullWidth
            />

            <FormTextField
                name="password"
                control={control}
                label={SIGNUP_FORM_TEXT.PASSWORD_LABEL}
                type="password"
                autoComplete="new-password"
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
                {SIGNUP_FORM_TEXT.SUBMIT_LABEL}
            </Button>
        </Stack>
    );
};

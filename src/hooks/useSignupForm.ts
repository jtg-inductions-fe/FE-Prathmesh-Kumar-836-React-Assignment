import { type FormEvent, useRef } from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { useCreateUserMutation, useLazyGetUsersByEmailQuery } from '@services';
import {
    type AuthUser,
    findUserByEmail,
    hashUserPassword,
    normalizeEmail,
    showNotification,
    type SignupFormValues,
    signupSchema,
    signupSuccess,
    toAuthUser,
} from '@slices';
import { getFirstWord } from '@utils';

import { useAppDispatch } from './store.hooks';

type SignupFormMessages = {
    EMAIL_EXISTS_FIELD: string;
    EMAIL_EXISTS_TOAST: string;
    SUCCESS: (name: string) => string;
    REQUEST_ERROR: string;
};

/**
 * Encapsulates sign-up form state, account creation, and duplicate-submit protection.
 */
export const useSignupForm = (messages: SignupFormMessages) => {
    const dispatch = useAppDispatch();
    const [triggerGetUsersByEmail] = useLazyGetUsersByEmailQuery();
    const [createUser] = useCreateUserMutation();
    const isSubmittingRef = useRef(false);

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

    const handleSignupValid = async (values: SignupFormValues) => {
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

            if (existingUser) {
                signupForm.setError('email', {
                    type: 'manual',
                    message: messages.EMAIL_EXISTS_FIELD,
                });
                dispatch(
                    showNotification({
                        message: messages.EMAIL_EXISTS_TOAST,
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
                    message: messages.SUCCESS(getFirstWord(createdUser.name)),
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

    const handleSignupSubmit = (event: FormEvent<HTMLFormElement>) => {
        void signupForm.handleSubmit(handleSignupValid)(event);
    };

    return {
        control: signupForm.control,
        isSubmitting: signupForm.formState.isSubmitting,
        reset: signupForm.reset,
        handleSubmit: handleSignupSubmit,
    };
};

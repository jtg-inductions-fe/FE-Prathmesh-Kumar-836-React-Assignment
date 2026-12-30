import { useEffect, useState } from 'react';

import { Button, Stack } from '@mui/material';

import { FormPasswordField, FormTextField } from '@components';
import { useSignupForm } from '@hooks';

import { SIGNUP_FORM_MESSAGES, SIGNUP_FORM_TEXT } from './SignupForm.constants';
import type { SignupFormContainerProps } from './SignupForm.types';
import { RoleSelectorContainer } from '../RoleSelector';

/**
 * Connected sign-up form container managing role selection, validation, password visibility, and submission.
 */
export const SignupFormContainer = ({
    onSubmittingChange,
}: SignupFormContainerProps) => {
    const [showPassword, setShowPassword] = useState(false);
    const { control, isSubmitting, handleSubmit } =
        useSignupForm(SIGNUP_FORM_MESSAGES);

    useEffect(() => {
        onSubmittingChange?.(isSubmitting);

        return () => {
            onSubmittingChange?.(false);
        };
    }, [isSubmitting, onSubmittingChange]);

    return (
        <Stack
            component="form"
            noValidate
            onSubmit={handleSubmit}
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

            <FormPasswordField
                name="password"
                control={control}
                label={SIGNUP_FORM_TEXT.PASSWORD_LABEL}
                autoComplete="new-password"
                showPassword={showPassword}
                disabled={isSubmitting}
                required
                onTogglePassword={() => setShowPassword((prev) => !prev)}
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

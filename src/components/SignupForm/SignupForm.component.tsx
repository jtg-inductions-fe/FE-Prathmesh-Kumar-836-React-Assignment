import { Controller } from 'react-hook-form';

import { Button } from '@mui/material';

import { SIGNUP_FORM_DEFAULTS } from './SignupForm.constants';
import { StyledSignupForm } from './SignupForm.styles';
import type { SignupFormProps } from './SignupForm.types';
import { FormPasswordField } from '../FormPasswordField';
import { FormTextField } from '../FormTextField';
import { RoleSelector } from '../RoleSelector';

/**
 * Presentational sign-up form with role selector, name, email, password, and submit action.
 */
export const SignupForm = ({
    control,
    showPassword,
    isSubmitting = false,
    onTogglePassword,
    onSubmit,
}: SignupFormProps) => (
    <StyledSignupForm component="form" noValidate onSubmit={onSubmit}>
        <Controller
            name="role"
            control={control}
            render={({ field }) => (
                <RoleSelector
                    value={field.value}
                    onChange={field.onChange}
                    disabled={isSubmitting}
                />
            )}
        />

        <FormTextField
            name="firstName"
            control={control}
            label={SIGNUP_FORM_DEFAULTS.FIRST_NAME_LABEL}
            autoComplete="given-name"
            disabled={isSubmitting}
            required
            fullWidth
        />

        <FormTextField
            name="lastName"
            control={control}
            label={SIGNUP_FORM_DEFAULTS.LAST_NAME_LABEL}
            autoComplete="family-name"
            disabled={isSubmitting}
            required
            fullWidth
        />

        <FormTextField
            name="email"
            control={control}
            label={SIGNUP_FORM_DEFAULTS.EMAIL_LABEL}
            type="email"
            autoComplete="email"
            disabled={isSubmitting}
            required
            fullWidth
        />

        <FormPasswordField
            name="password"
            control={control}
            label={SIGNUP_FORM_DEFAULTS.PASSWORD_LABEL}
            autoComplete="new-password"
            showPassword={showPassword}
            disabled={isSubmitting}
            required
            onTogglePassword={onTogglePassword}
        />

        <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={isSubmitting}
            fullWidth
        >
            {SIGNUP_FORM_DEFAULTS.SUBMIT_LABEL}
        </Button>
    </StyledSignupForm>
);

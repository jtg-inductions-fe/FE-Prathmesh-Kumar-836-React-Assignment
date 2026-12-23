import { Button } from '@mui/material';

import { LOGIN_FORM_DEFAULTS } from './LoginForm.constants';
import { StyledLoginForm } from './LoginForm.styles';
import type { LoginFormProps } from './LoginForm.types';
import { FormPasswordField } from '../FormPasswordField';
import { FormTextField } from '../FormTextField';

/**
 * Presentational login form with controlled email, password, and submit action.
 */
export const LoginForm = ({
    control,
    showPassword,
    isSubmitting = false,
    onTogglePassword,
    onSubmit,
}: LoginFormProps) => (
    <StyledLoginForm component="form" noValidate onSubmit={onSubmit}>
        <FormTextField
            name="email"
            control={control}
            label={LOGIN_FORM_DEFAULTS.EMAIL_LABEL}
            type="email"
            autoComplete="email"
            disabled={isSubmitting}
            required
            fullWidth
        />

        <FormPasswordField
            name="password"
            control={control}
            label={LOGIN_FORM_DEFAULTS.PASSWORD_LABEL}
            autoComplete="current-password"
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
            {LOGIN_FORM_DEFAULTS.SUBMIT_LABEL}
        </Button>
    </StyledLoginForm>
);

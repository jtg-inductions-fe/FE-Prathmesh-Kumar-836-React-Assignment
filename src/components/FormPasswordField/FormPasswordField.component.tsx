import type { FieldValues } from 'react-hook-form';

import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { IconButton, InputAdornment } from '@mui/material';

import { FORM_PASSWORD_FIELD_DEFAULTS } from './FormPasswordField.constants';
import type { FormPasswordFieldProps } from './FormPasswordField.types';
import { FormTextField } from '../FormTextField';

/**
 * Reusable RHF-controlled password field with visibility toggle adornment.
 */
export const FormPasswordField = <TFieldValues extends FieldValues>({
    name,
    control,
    label = FORM_PASSWORD_FIELD_DEFAULTS.LABEL,
    autoComplete = 'current-password',
    showPassword,
    disabled = false,
    required = false,
    toggleAriaLabel = FORM_PASSWORD_FIELD_DEFAULTS.TOGGLE_ARIA_LABEL,
    onTogglePassword,
}: FormPasswordFieldProps<TFieldValues>) => (
    <FormTextField
        name={name}
        control={control}
        label={label}
        type={showPassword ? 'text' : 'password'}
        autoComplete={autoComplete}
        disabled={disabled}
        required={required}
        fullWidth
        slotProps={{
            input: {
                endAdornment: (
                    <InputAdornment position="end">
                        <IconButton
                            aria-label={toggleAriaLabel}
                            onClick={onTogglePassword}
                            disabled={disabled}
                            edge="end"
                        >
                            {showPassword ? (
                                <VisibilityOffIcon />
                            ) : (
                                <VisibilityIcon />
                            )}
                        </IconButton>
                    </InputAdornment>
                ),
            },
        }}
    />
);

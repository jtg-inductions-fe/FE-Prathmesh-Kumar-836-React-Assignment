import { useState } from 'react';

import { Controller, type FieldValues } from 'react-hook-form';

import { FORM_TEXT_FIELD_DEFAULTS } from './FormTextField.constants';
import { getFormTextFieldSlotProps } from './FormTextField.helpers';
import { StyledFormTextField } from './FormTextField.styles';
import type { FormTextFieldProps } from './FormTextField.types';

/**
 * Reusable React Hook Form controlled wrapper around MUI TextField with optional password visibility toggle.
 */
export const FormTextField = <TFieldValues extends FieldValues>({
    name,
    control,
    helperText,
    slotProps,
    type,
    toggleAriaLabel = FORM_TEXT_FIELD_DEFAULTS.PASSWORD_TOGGLE_ARIA_LABEL,
    ...textFieldProps
}: FormTextFieldProps<TFieldValues>) => {
    // States
    const [showPassword, setShowPassword] = useState(false);

    // Local variables
    const isPasswordField = type === 'password';
    const resolvedType = isPasswordField && showPassword ? 'text' : type;

    // Handlers
    const handleTogglePassword = () => {
        setShowPassword((prev) => !prev);
    };

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => {
                const { ref, ...fieldProps } = field;
                const resolvedHelperText =
                    fieldState.error?.message ?? helperText;

                return (
                    <StyledFormTextField
                        {...textFieldProps}
                        {...fieldProps}
                        type={resolvedType}
                        inputRef={ref}
                        value={fieldProps.value ?? ''}
                        error={Boolean(fieldState.error)}
                        helperText={resolvedHelperText ?? '\u00A0'}
                        slotProps={getFormTextFieldSlotProps({
                            slotProps,
                            helperText: resolvedHelperText,
                            isPasswordField,
                            showPassword,
                            disabled: textFieldProps.disabled,
                            toggleAriaLabel,
                            onTogglePassword: handleTogglePassword,
                        })}
                    />
                );
            }}
        />
    );
};

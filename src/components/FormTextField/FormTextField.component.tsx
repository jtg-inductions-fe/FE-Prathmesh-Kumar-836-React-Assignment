import { useState } from 'react';

import { Controller, type FieldValues } from 'react-hook-form';

import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { IconButton, InputAdornment } from '@mui/material';

import { FORM_TEXT_FIELD_DEFAULTS } from './FormTextField.constants';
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
    const customInputProps =
        typeof slotProps?.input === 'function' ? undefined : slotProps?.input;

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => {
                const { ref, ...fieldProps } = field;
                const resolvedHelperText =
                    fieldState.error?.message ?? helperText;
                const customFormHelperText =
                    typeof slotProps?.formHelperText === 'function'
                        ? undefined
                        : slotProps?.formHelperText;

                return (
                    <StyledFormTextField
                        {...textFieldProps}
                        {...fieldProps}
                        type={resolvedType}
                        inputRef={ref}
                        value={fieldProps.value ?? ''}
                        error={Boolean(fieldState.error)}
                        helperText={resolvedHelperText ?? '\u00A0'}
                        slotProps={{
                            ...slotProps,
                            input:
                                typeof slotProps?.input === 'function'
                                    ? slotProps.input
                                    : {
                                          ...customInputProps,
                                          ...(isPasswordField && {
                                              endAdornment:
                                                  customInputProps?.endAdornment ?? (
                                                      <InputAdornment position="end">
                                                          <IconButton
                                                              aria-label={
                                                                  toggleAriaLabel
                                                              }
                                                              onClick={() =>
                                                                  setShowPassword(
                                                                      (prev) =>
                                                                          !prev,
                                                                  )
                                                              }
                                                              disabled={
                                                                  textFieldProps.disabled
                                                              }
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
                                          }),
                                      },
                            formHelperText:
                                typeof slotProps?.formHelperText === 'function'
                                    ? slotProps.formHelperText
                                    : {
                                          'aria-hidden': !resolvedHelperText,
                                          ...customFormHelperText,
                                      },
                        }}
                    />
                );
            }}
        />
    );
};

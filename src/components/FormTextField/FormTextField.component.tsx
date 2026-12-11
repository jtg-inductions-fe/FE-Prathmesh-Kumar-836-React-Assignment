import { Controller, type FieldValues } from 'react-hook-form';

import { TextField } from '@mui/material';

import type { FormTextFieldProps } from './FormTextField.types';

/**
 * Reusable React Hook Form controlled wrapper around MUI TextField.
 */
export const FormTextField = <TFieldValues extends FieldValues>({
    name,
    control,
    helperText,
    ...textFieldProps
}: FormTextFieldProps<TFieldValues>) => (
    <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
            <TextField
                {...textFieldProps}
                {...field}
                value={field.value ?? ''}
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message ?? helperText}
            />
        )}
    />
);

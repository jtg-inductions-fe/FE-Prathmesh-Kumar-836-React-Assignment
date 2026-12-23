import { Controller, type FieldValues } from 'react-hook-form';

import { StyledFormTextField } from './FormTextField.styles';
import type { FormTextFieldProps } from './FormTextField.types';

/**
 * Reusable React Hook Form controlled wrapper around MUI TextField.
 */
export const FormTextField = <TFieldValues extends FieldValues>({
    name,
    control,
    helperText,
    slotProps,
    ...textFieldProps
}: FormTextFieldProps<TFieldValues>) => (
    <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => {
            const { ref, ...fieldProps } = field;
            const resolvedHelperText = fieldState.error?.message ?? helperText;
            const customFormHelperText =
                typeof slotProps?.formHelperText === 'function'
                    ? undefined
                    : slotProps?.formHelperText;

            return (
                <StyledFormTextField
                    {...textFieldProps}
                    {...fieldProps}
                    inputRef={ref}
                    value={fieldProps.value ?? ''}
                    error={Boolean(fieldState.error)}
                    helperText={resolvedHelperText ?? '\u00A0'}
                    slotProps={{
                        ...slotProps,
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

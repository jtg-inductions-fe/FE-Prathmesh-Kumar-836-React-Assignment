import type { Control, FieldValues, Path } from 'react-hook-form';

import type { TextFieldProps } from '@mui/material';

export type FormTextFieldProps<TFieldValues extends FieldValues> = Omit<
    TextFieldProps,
    'name' | 'defaultValue'
> & {
    name: Path<TFieldValues>;
    control: Control<TFieldValues>;
    toggleAriaLabel?: string;
};

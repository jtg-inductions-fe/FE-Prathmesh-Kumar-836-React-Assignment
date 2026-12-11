import type { Control, FieldValues, Path } from 'react-hook-form';

import type { TextFieldProps } from '@mui/material';

export interface FormTextFieldProps<TFieldValues extends FieldValues>
    extends Omit<TextFieldProps, 'name' | 'defaultValue'> {
    name: Path<TFieldValues>;
    control: Control<TFieldValues>;
}

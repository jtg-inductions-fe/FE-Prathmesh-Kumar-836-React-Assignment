import type { Control, FieldValues, Path } from 'react-hook-form';

export type FormPasswordFieldProps<TFieldValues extends FieldValues> = {
    name: Path<TFieldValues>;
    control: Control<TFieldValues>;
    label?: string;
    autoComplete?: 'current-password' | 'new-password';
    showPassword: boolean;
    disabled?: boolean;
    required?: boolean;
    toggleAriaLabel?: string;
    onTogglePassword: () => void;
};

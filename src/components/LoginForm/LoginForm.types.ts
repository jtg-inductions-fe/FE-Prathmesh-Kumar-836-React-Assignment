import type { FormEvent } from 'react';
import type { Control } from 'react-hook-form';

import type { LoginFormValues } from '@slices';

export type LoginFormProps = {
    control: Control<LoginFormValues>;
    showPassword: boolean;
    isSubmitting?: boolean;
    onTogglePassword: () => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

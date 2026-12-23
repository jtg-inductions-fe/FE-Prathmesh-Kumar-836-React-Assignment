import type { FormEvent } from 'react';
import type { Control } from 'react-hook-form';

import type { SignupFormValues } from '@slices';

export type SignupFormProps = {
    control: Control<SignupFormValues>;
    showPassword: boolean;
    isSubmitting?: boolean;
    onTogglePassword: () => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

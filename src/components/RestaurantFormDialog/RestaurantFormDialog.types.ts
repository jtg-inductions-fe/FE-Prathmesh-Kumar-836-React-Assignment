import type { FormEvent } from 'react';
import type { Control } from 'react-hook-form';

import type { RestaurantFormValues } from '@features';

export type RestaurantFormMode = 'create' | 'edit';

export type RestaurantFormDialogProps = {
    isOpen: boolean;
    mode: RestaurantFormMode;
    control: Control<RestaurantFormValues>;
    isSubmitting?: boolean;
    onClose: () => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

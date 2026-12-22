import type { FormEvent } from 'react';
import type { Control } from 'react-hook-form';

import type { StoreHoursFormValues } from '@slices';

export type StoreHoursDialogProps = {
    isOpen: boolean;
    restaurantName: string;
    control: Control<StoreHoursFormValues>;
    isSubmitting?: boolean;
    onClose: () => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

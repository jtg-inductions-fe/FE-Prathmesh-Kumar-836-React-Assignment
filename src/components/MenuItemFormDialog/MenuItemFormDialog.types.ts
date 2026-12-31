import type { FormEvent } from 'react';
import type { Control } from 'react-hook-form';

import type { MenuCategory, MenuItemFormValues } from '@slices';

export type MenuItemFormMode = 'create' | 'edit';

export type MenuItemFormDialogProps = {
    isOpen: boolean;
    mode: MenuItemFormMode;
    control: Control<MenuItemFormValues>;
    categories?: readonly MenuCategory[];
    isSubmitting?: boolean;
    onClose: () => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

import type { Control } from 'react-hook-form';

import type { SignupFormValues } from '@slices';

export type RoleSelectorContainerProps = {
    control: Control<SignupFormValues>;
    disabled?: boolean;
};

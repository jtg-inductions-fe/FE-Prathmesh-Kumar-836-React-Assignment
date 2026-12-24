import type { UserRole } from '@slices';

export type RoleSelectorProps = {
    value: UserRole;
    onChange: (role: UserRole) => void;
    heading?: string;
    disabled?: boolean;
};

import type { UserRole } from '@slices';

export interface RoleSelectorProps {
    value: UserRole;
    onChange: (role: UserRole) => void;
    heading?: string;
}

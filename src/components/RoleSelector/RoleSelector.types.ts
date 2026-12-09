import type { UserRole } from '@features';

export interface RoleSelectorProps {
    value: UserRole;
    onChange: (role: UserRole) => void;
    heading?: string;
}

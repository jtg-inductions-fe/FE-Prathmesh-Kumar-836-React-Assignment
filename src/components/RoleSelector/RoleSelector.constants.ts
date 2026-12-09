import type { UserRole } from '@features';

export const ROLE_SELECTOR = {
    HEADING: 'Role Selection',
    OPTIONS: [
        { value: 'customer', label: 'Customer' },
        { value: 'owner', label: 'Restaurant Partner' },
    ] satisfies ReadonlyArray<{ value: UserRole; label: string }>,
} as const;

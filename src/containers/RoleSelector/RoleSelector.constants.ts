import type { UserRole } from '@slices';

export const ROLE_VALUES = [
    'customer',
    'owner',
] as const satisfies readonly UserRole[];

export const ROLE_SELECTOR = {
    HEADING: 'Role Selection',
    OPTIONS: [
        { value: ROLE_VALUES[0], label: 'Customer' },
        { value: ROLE_VALUES[1], label: 'Restaurant Partner' },
    ] satisfies ReadonlyArray<{ value: UserRole; label: string }>,
} as const;

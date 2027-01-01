import type { ReactNode } from 'react';

import type { UserRole } from '@slices';

export type RouteGuardProps = {
    allowedRoles?: UserRole[];
    children?: ReactNode;
};

export type RedirectState = {
    from?: {
        pathname?: string;
        search?: string;
    };
};

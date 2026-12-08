import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router';

import type { UserRole } from '@models';

import { ROUTES } from './routes.constant';

export interface ProtectedRouteProps {
    isAuthenticated: boolean;
    role: UserRole;
    allowedRoles?: UserRole[];
    children: ReactNode;
}

interface RedirectState {
    from?: {
        pathname?: string;
        search?: string;
    };
}

const hasFromPathname = (state: unknown): state is RedirectState =>
    typeof state === 'object' &&
    state !== null &&
    'from' in state &&
    typeof (state as RedirectState).from?.pathname === 'string';

/**
 * Guards authenticated routes and optionally restricts access by user role.
 * Preserves the attempted location in router state for post-login redirect.
 */
export const ProtectedRoute = ({
    isAuthenticated,
    role,
    allowedRoles,
    children,
}: ProtectedRouteProps) => {
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.AUTH} state={{ from: location }} replace />;
    }

    if (allowedRoles && !allowedRoles.includes(role)) {
        return <Navigate to={ROUTES.RESTAURANTS} replace />;
    }

    return <>{children}</>;
};

export interface GuestRouteProps {
    isAuthenticated: boolean;
    children: ReactNode;
}

/**
 * Redirects already-authenticated users away from guest-only pages (e.g., /auth),
 * returning them to their original destination when available.
 */
export const GuestRoute = ({ isAuthenticated, children }: GuestRouteProps) => {
    const location = useLocation();

    if (isAuthenticated) {
        const redirectTarget = hasFromPathname(location.state)
            ? `${location.state.from?.pathname}${location.state.from?.search ?? ''}`
            : ROUTES.RESTAURANTS;

        return <Navigate to={redirectTarget} replace />;
    }

    return <>{children}</>;
};

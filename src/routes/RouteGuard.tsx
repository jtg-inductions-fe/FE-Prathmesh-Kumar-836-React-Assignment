import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';

import { ROUTES } from '@constants';
import type { UserRole } from '@features';
import { useAppSelector } from '@store';

export interface RouteGuardProps {
    requireAuth?: boolean;
    allowedRoles?: UserRole[];
    children?: ReactNode;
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
 * Unified route guard for guest-only, authenticated, and role-restricted routes.
 */
export const RouteGuard = ({
    requireAuth = true,
    allowedRoles,
    children,
}: RouteGuardProps) => {
    const location = useLocation();
    const { isAuthenticated, currentUser } = useAppSelector(
        (state) => state.auth,
    );
    const role = currentUser?.role ?? 'customer';

    if (!requireAuth && isAuthenticated) {
        const redirectTarget = hasFromPathname(location.state)
            ? `${location.state.from?.pathname}${location.state.from?.search ?? ''}`
            : ROUTES.RESTAURANTS;

        return <Navigate to={redirectTarget} replace />;
    }

    if (requireAuth && !isAuthenticated) {
        return <Navigate to={ROUTES.AUTH} state={{ from: location }} replace />;
    }

    if (requireAuth && allowedRoles && !allowedRoles.includes(role)) {
        return <Navigate to={ROUTES.RESTAURANTS} replace />;
    }

    return <>{children ?? <Outlet />}</>;
};

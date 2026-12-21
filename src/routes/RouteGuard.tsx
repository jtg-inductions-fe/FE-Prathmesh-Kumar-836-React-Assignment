import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';

import { ROUTES } from '@constants';
import { useAppSelector } from '@hooks';
import type { UserRole } from '@slices';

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

    if (!requireAuth) {
        if (!isAuthenticated) {
            return <>{children ?? <Outlet />}</>;
        }

        const redirectFrom = (location.state as RedirectState | null)?.from;
        const redirectTarget = redirectFrom?.pathname
            ? `${redirectFrom.pathname}${redirectFrom.search ?? ''}`
            : ROUTES.RESTAURANTS;

        return <Navigate to={redirectTarget} replace />;
    }

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.AUTH} state={{ from: location }} replace />;
    }

    if (allowedRoles && !allowedRoles.includes(role)) {
        return <Navigate to={ROUTES.RESTAURANTS} replace />;
    }

    return <>{children ?? <Outlet />}</>;
};

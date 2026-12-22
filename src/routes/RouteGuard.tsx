import { Navigate, Outlet } from 'react-router';

import { ROUTES } from '@constants';
import { useAppSelector } from '@hooks';

import type { RouteGuardProps } from './routes.types';

/**
 * Unified route guard for guest-only, authenticated, and role-restricted routes.
 */
export const RouteGuard = ({
    requireAuth = true,
    allowedRoles,
    children,
}: RouteGuardProps) => {
    const { isAuthenticated, currentUser } = useAppSelector(
        (state) => state.auth,
    );
    const role = currentUser?.role ?? 'customer';

    if (!requireAuth) {
        return isAuthenticated ? (
            <Navigate to={ROUTES.RESTAURANTS} replace />
        ) : (
            <>{children ?? <Outlet />}</>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.AUTH} replace />;
    }

    if (allowedRoles && !allowedRoles.includes(role)) {
        return <Navigate to={ROUTES.RESTAURANTS} replace />;
    }

    return <>{children ?? <Outlet />}</>;
};

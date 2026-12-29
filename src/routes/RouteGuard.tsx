import { Navigate, Outlet, useLocation } from 'react-router';

import { ROUTES } from '@constants';
import { useAppSelector } from '@hooks';

import type { RouteGuardProps } from './routes.types';

/**
 * Route guard protecting authenticated and role-restricted routes.
 */
export const RouteGuard = ({ allowedRoles, children }: RouteGuardProps) => {
    const location = useLocation();
    const { isAuthenticated, currentUser } = useAppSelector(
        (state) => state.auth,
    );
    const role = currentUser?.role ?? 'customer';

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.AUTH} state={{ from: location }} replace />;
    }

    if (allowedRoles && !allowedRoles.includes(role)) {
        return <Navigate to={ROUTES.RESTAURANTS} replace />;
    }

    return <>{children ?? <Outlet />}</>;
};

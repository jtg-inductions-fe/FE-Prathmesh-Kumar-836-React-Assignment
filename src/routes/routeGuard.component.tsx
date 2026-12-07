import type { ReactNode } from 'react';
import { Navigate } from 'react-router';

import { ROUTES } from './routes.constant';
import type { UserRole } from './routes.types';

export interface ProtectedRouteProps {
    isAuthenticated: boolean;
    role: UserRole;
    allowedRoles?: UserRole[];
    children: ReactNode;
}

/**
 * Guards authenticated routes and optionally restricts access by user role.
 */
export const ProtectedRoute = ({
    isAuthenticated,
    role,
    allowedRoles,
    children,
}: ProtectedRouteProps) => {
    if (!isAuthenticated) {
        return <Navigate to={ROUTES.AUTH} replace />;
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
 * Redirects already-authenticated users away from guest-only pages (e.g., /auth).
 */
export const GuestRoute = ({ isAuthenticated, children }: GuestRouteProps) => {
    if (isAuthenticated) {
        return <Navigate to={ROUTES.RESTAURANTS} replace />;
    }

    return <>{children}</>;
};

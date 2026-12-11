import { Suspense } from 'react';

import {
    createBrowserRouter,
    Navigate,
    Outlet,
    RouterProvider,
} from 'react-router';

import { Typography } from '@mui/material';

import { LoadingState, SurfaceCard } from '@components';
import { ROUTES } from '@constants';
import { AppShell, FeedbackSnackbarContainer } from '@containers';
import type { UserRole } from '@models';
import { logout, useAppDispatch, useAppSelector } from '@store';

import { GuestRoute, ProtectedRoute } from './routeGuard.component';

const RoutePlaceholder = ({ title }: { title: string }) => (
    <SurfaceCard>
        <Typography variant="h2" component="h1">
            {title}
        </Typography>
    </SurfaceCard>
);

const AuthRoute = () => {
    const { isAuthenticated } = useAppSelector((state) => state.auth);

    return (
        <GuestRoute isAuthenticated={isAuthenticated}>
            <RoutePlaceholder title="Sign In / Sign Up" />
        </GuestRoute>
    );
};

const ProtectedAppRoute = () => {
    const dispatch = useAppDispatch();
    const { isAuthenticated, currentUser } = useAppSelector(
        (state) => state.auth,
    );
    const cartItems = useAppSelector((state) => state.cart.items);

    const role = currentUser?.role ?? 'customer';
    const userName = currentUser?.name ?? '';
    const cartItemCount = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0,
    );

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <ProtectedRoute isAuthenticated={isAuthenticated} role={role}>
            <AppShell
                role={role}
                userName={userName}
                cartItemCount={cartItemCount}
                onLogout={handleLogout}
            />
        </ProtectedRoute>
    );
};

const RoleProtectedRoute = ({ allowedRoles }: { allowedRoles: UserRole[] }) => {
    const { isAuthenticated, currentUser } = useAppSelector(
        (state) => state.auth,
    );
    const role = currentUser?.role ?? 'customer';

    return (
        <ProtectedRoute
            isAuthenticated={isAuthenticated}
            role={role}
            allowedRoles={allowedRoles}
        >
            <Outlet />
        </ProtectedRoute>
    );
};

const HomeRedirect = () => {
    const { isAuthenticated } = useAppSelector((state) => state.auth);

    return (
        <Navigate
            to={isAuthenticated ? ROUTES.RESTAURANTS : ROUTES.AUTH}
            replace
        />
    );
};

const router = createBrowserRouter([
    {
        path: ROUTES.AUTH,
        element: <AuthRoute />,
    },
    {
        element: <ProtectedAppRoute />,
        children: [
            {
                path: ROUTES.RESTAURANTS,
                element: <RoutePlaceholder title="Restaurant Discovery" />,
            },
            {
                path: ROUTES.RESTAURANT_DETAILS,
                element: <RoutePlaceholder title="Restaurant Details & Menu" />,
            },
            {
                path: ROUTES.ORDERS,
                element: <RoutePlaceholder title="Orders Portal" />,
            },
            {
                element: <RoleProtectedRoute allowedRoles={['customer']} />,
                children: [
                    {
                        path: ROUTES.CART,
                        element: <RoutePlaceholder title="Cart & Checkout" />,
                    },
                ],
            },
            {
                element: <RoleProtectedRoute allowedRoles={['owner']} />,
                children: [
                    {
                        path: ROUTES.COUPONS,
                        element: <RoutePlaceholder title="Manage Coupons" />,
                    },
                ],
            },
        ],
    },
    {
        path: ROUTES.ROOT,
        element: <HomeRedirect />,
    },
    {
        path: '*',
        element: <HomeRedirect />,
    },
]);

/**
 * Top-level React Router v7 data-router configuration for ZestPlate.
 */
export const AppRoutes = () => (
    <>
        <Suspense fallback={<LoadingState isFullHeight />}>
            <RouterProvider router={router} />
        </Suspense>
        <FeedbackSnackbarContainer />
    </>
);

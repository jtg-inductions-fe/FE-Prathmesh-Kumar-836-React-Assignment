import { Suspense } from 'react';

import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';

import { Typography } from '@mui/material';

import { LoadingState, SurfaceCard } from '@components';
import { ROUTES } from '@constants';
import { AppShell, FeedbackSnackbarContainer } from '@containers';
import { useAppSelector } from '@store';

import { RouteGuard } from './RouteGuard';

const RoutePlaceholder = ({ title }: { title: string }) => (
    <SurfaceCard>
        <Typography variant="h2" component="h1">
            {title}
        </Typography>
    </SurfaceCard>
);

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
        element: <RouteGuard requireAuth={false} />,
        children: [
            {
                path: ROUTES.AUTH,
                element: <RoutePlaceholder title="Sign In / Sign Up" />,
            },
        ],
    },
    {
        element: (
            <RouteGuard>
                <AppShell />
            </RouteGuard>
        ),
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
                element: <RouteGuard allowedRoles={['customer']} />,
                children: [
                    {
                        path: ROUTES.CART,
                        element: <RoutePlaceholder title="Cart & Checkout" />,
                    },
                ],
            },
            {
                element: <RouteGuard allowedRoles={['owner']} />,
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

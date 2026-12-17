import { Suspense } from 'react';

import {
    createBrowserRouter,
    Navigate,
    Outlet,
    RouterProvider,
} from 'react-router';

import { Card, CardContent, Typography } from '@mui/material';

import { LoadingState } from '@components';
import { ROUTES } from '@constants';
import {
    AuthPageContainer,
    DiscoveryPageContainer,
    MainLayoutContainer,
    ToastContainer,
} from '@containers';
import { useAppSelector } from '@hooks';

import { RouteGuard } from './RouteGuard';

const RoutePlaceholder = ({ title }: { title: string }) => (
    <Card>
        <CardContent sx={{ p: { xs: 4, md: 6 } }}>
            <Typography variant="h2" component="h1">
                {title}
            </Typography>
        </CardContent>
    </Card>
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

const RootLayout = () => (
    <>
        <Suspense fallback={<LoadingState isFullHeight />}>
            <Outlet />
        </Suspense>
        <ToastContainer />
    </>
);

const router = createBrowserRouter([
    {
        element: <RootLayout />,
        children: [
            {
                path: ROUTES.AUTH,
                element: <AuthPageContainer />,
            },
        ],
    },
    {
        element: (
            <RouteGuard>
                <MainLayoutContainer />
            </RouteGuard>
        ),
        children: [
            {
                path: ROUTES.RESTAURANTS,
                element: <DiscoveryPageContainer />,
            },
            {
                path: ROUTES.RESTAURANT_DETAILS(),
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
                        path: ROUTES.AUTH,
                        element: <AuthPageContainer />,
                    },
                ],
            },
            {
                element: (
                    <RouteGuard>
                        <MainLayoutContainer />
                    </RouteGuard>
                ),
                children: [
                    {
                        path: ROUTES.RESTAURANTS,
                        element: (
                            <RoutePlaceholder title="Restaurant Discovery" />
                        ),
                    },
                    {
                        path: ROUTES.RESTAURANT_DETAILS(),
                        element: (
                            <RoutePlaceholder title="Restaurant Details & Menu" />
                        ),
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
                                element: (
                                    <RoutePlaceholder title="Cart & Checkout" />
                                ),
                            },
                        ],
                    },
                    {
                        element: <RouteGuard allowedRoles={['owner']} />,
                        children: [
                            {
                                path: ROUTES.COUPONS,
                                element: (
                                    <RoutePlaceholder title="Manage Coupons" />
                                ),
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
        ],
    },
]);

/**
 * Top-level React Router v7 data-router configuration for ZestPlate.
 */
export const AppRoutes = () => <RouterProvider router={router} />;

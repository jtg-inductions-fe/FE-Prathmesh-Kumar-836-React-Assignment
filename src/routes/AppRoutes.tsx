import { Suspense } from 'react';

import {
    createBrowserRouter,
    Navigate,
    Outlet,
    RouterProvider,
    useLocation,
} from 'react-router';

import { LoadingState } from '@components';
import { ROUTES } from '@constants';
import { MainLayoutContainer, ToastContainer } from '@containers';
import { useAppSelector } from '@hooks';

import { ErrorPage, NotFoundPage } from './RouteFallback';
import { RouteGuard } from './RouteGuard';
import type { RedirectState } from './routes.types';

const AuthRoute = () => {
    const location = useLocation();
    const { isAuthenticated } = useAppSelector((state) => state.auth);

    if (isAuthenticated) {
        const redirectFrom = (location.state as RedirectState | null)?.from;
        const redirectTarget = redirectFrom?.pathname
            ? `${redirectFrom.pathname}${redirectFrom.search ?? ''}`
            : ROUTES.RESTAURANTS;

        return <Navigate to={redirectTarget} replace />;
    }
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
        errorElement: <ErrorPage />,
        children: [
            {
                path: ROUTES.AUTH,
                element: <AuthRoute />,
            },
            {
                element: (
                    <RouteGuard>
                        <MainLayoutContainer />
                    </RouteGuard>
                ),
                children: [
                    {
                        element: <RouteGuard allowedRoles={['customer']} />,
                        children: [],
                    },
                    {
                        element: <RouteGuard allowedRoles={['owner']} />,
                        children: [],
                    },
                ],
            },
            {
                path: ROUTES.ROOT,
                element: <HomeRedirect />,
            },
            {
                path: '*',
                element: <NotFoundPage />,
            },
        ],
    },
]);

/**
 * Top-level React Router v7 data-router configuration for ZestPlate.
 */
export const AppRoutes = () => <RouterProvider router={router} />;

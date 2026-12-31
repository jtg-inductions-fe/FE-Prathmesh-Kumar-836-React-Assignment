import {
    createBrowserRouter,
    Navigate,
    Outlet,
    RouterProvider,
    useLocation,
} from 'react-router';

import { ROUTES } from '@constants';
import {
    CartPageContainer,
    OrdersPageContainer,
    RestaurantDetailsPageContainer,
} from '@containers';
import { useAppSelector } from '@hooks';
import { AuthLayout, MainLayout, RootLayout } from '@layout';
import { AuthPage, DiscoveryPage, ErrorPage, NotFoundPage } from '@pages';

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

    return <Outlet />;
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
        element: <RootLayout />,
        errorElement: <ErrorPage />,
        children: [
            {
                path: ROUTES.AUTH,
                element: <AuthRoute />,
                children: [
                    {
                        element: <AuthLayout />,
                        children: [
                            {
                                index: true,
                                element: <AuthPage />,
                            },
                        ],
                    },
                ],
            },
            {
                element: (
                    <RouteGuard>
                        <MainLayout />
                    </RouteGuard>
                ),
                children: [
                    {
                        path: ROUTES.RESTAURANTS,
                        element: <DiscoveryPage />,
                    },
                    {
                        path: ROUTES.RESTAURANT_DETAILS(),
                        element: <RestaurantDetailsPageContainer />,
                    },
                    {
                        path: ROUTES.ORDERS,
                        element: <OrdersPageContainer />,
                    },
                    {
                        element: <RouteGuard allowedRoles={['customer']} />,
                        children: [
                            {
                                path: ROUTES.CART,
                                element: <CartPageContainer />,
                            },
                        ],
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

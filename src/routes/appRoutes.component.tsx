import { BrowserRouter, Navigate, Route, Routes } from 'react-router';

import { Typography } from '@mui/material';

import { SurfaceCard } from '@components';
import { AppShell } from '@containers';

import { GuestRoute, ProtectedRoute } from './routeGuard.component';
import { ROUTES } from './routes.constant';
import type { AuthSession } from './routes.types';

/* Temporary session stub until Redux auth slice is connected */
const DEFAULT_SESSION: AuthSession = {
    isAuthenticated: true,
    role: 'customer',
    userName: 'Alex Rivera',
};

const RoutePlaceholder = ({ title }: { title: string }) => (
    <SurfaceCard>
        <Typography variant="h2" component="h1">
            {title}
        </Typography>
    </SurfaceCard>
);

/**
 * Top-level React Router v7 configuration for ZestPlate.
 */
export const AppRoutes = () => {
    const { isAuthenticated, role, userName } = DEFAULT_SESSION;

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path={ROUTES.AUTH}
                    element={
                        <GuestRoute isAuthenticated={isAuthenticated}>
                            <RoutePlaceholder title="Sign In / Sign Up" />
                        </GuestRoute>
                    }
                />

                <Route
                    element={
                        <ProtectedRoute
                            isAuthenticated={isAuthenticated}
                            role={role}
                        >
                            <AppShell role={role} userName={userName} />
                        </ProtectedRoute>
                    }
                >
                    <Route
                        path={ROUTES.RESTAURANTS}
                        element={
                            <RoutePlaceholder title="Restaurant Discovery" />
                        }
                    />
                    <Route
                        path={ROUTES.RESTAURANT_DETAILS}
                        element={
                            <RoutePlaceholder title="Restaurant Details & Menu" />
                        }
                    />
                    <Route
                        path={ROUTES.ORDERS}
                        element={<RoutePlaceholder title="Orders Portal" />}
                    />
                    <Route
                        path={ROUTES.CART}
                        element={
                            <ProtectedRoute
                                isAuthenticated={isAuthenticated}
                                role={role}
                                allowedRoles={['customer']}
                            >
                                <RoutePlaceholder title="Cart & Checkout" />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path={ROUTES.COUPONS}
                        element={
                            <ProtectedRoute
                                isAuthenticated={isAuthenticated}
                                role={role}
                                allowedRoles={['owner']}
                            >
                                <RoutePlaceholder title="Manage Coupons" />
                            </ProtectedRoute>
                        }
                    />
                </Route>

                <Route
                    path={ROUTES.ROOT}
                    element={
                        <Navigate
                            to={
                                isAuthenticated
                                    ? ROUTES.RESTAURANTS
                                    : ROUTES.AUTH
                            }
                            replace
                        />
                    }
                />
                <Route
                    path="*"
                    element={
                        <Navigate
                            to={
                                isAuthenticated
                                    ? ROUTES.RESTAURANTS
                                    : ROUTES.AUTH
                            }
                            replace
                        />
                    }
                />
            </Routes>
        </BrowserRouter>
    );
};

import { Suspense } from 'react';

import { BrowserRouter, Navigate, Route, Routes } from 'react-router';

import { Typography } from '@mui/material';

import { LoadingState, SurfaceCard } from '@components';
import { ROUTES } from '@constants';
import { AppShell, FeedbackSnackbarContainer } from '@containers';
import { logout, useAppDispatch, useAppSelector } from '@store';

import { GuestRoute, ProtectedRoute } from './routeGuard.component';

const RoutePlaceholder = ({ title }: { title: string }) => (
    <SurfaceCard>
        <Typography variant="h2" component="h1">
            {title}
        </Typography>
    </SurfaceCard>
);

/**
 * Top-level React Router v7 configuration for ZestPlate, wired to Redux auth and cart state.
 */
export const AppRoutes = () => {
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
        <BrowserRouter>
            <Suspense fallback={<LoadingState isFullHeight />}>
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
                                <AppShell
                                    role={role}
                                    userName={userName}
                                    cartItemCount={cartItemCount}
                                    onLogout={handleLogout}
                                />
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
            </Suspense>
            <FeedbackSnackbarContainer />
        </BrowserRouter>
    );
};

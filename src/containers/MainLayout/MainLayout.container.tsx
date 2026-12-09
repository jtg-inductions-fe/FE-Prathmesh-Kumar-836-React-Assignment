import { Outlet } from 'react-router';

import { Box, Container } from '@mui/material';

import { LAYOUT } from '@constants';
import { logout } from '@features';
import { useAppDispatch, useAppSelector } from '@store';

import { HeaderContainer } from '../Header';

/**
 * Authenticated main layout rendering the shared Header and responsive main content container.
 */
export const MainLayoutContainer = () => {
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
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <HeaderContainer
                isAuthenticated={isAuthenticated}
                role={role}
                userName={userName}
                cartItemCount={cartItemCount}
                onLogout={handleLogout}
            />
            <Container
                component="main"
                maxWidth={false}
                sx={{
                    maxWidth: LAYOUT.MAX_CONTENT_WIDTH,
                    py: { xs: 4, sm: 5, md: 6 },
                    px: { xs: 4, sm: 6, md: 8 },
                }}
            >
                <Outlet />
            </Container>
        </Box>
    );
};

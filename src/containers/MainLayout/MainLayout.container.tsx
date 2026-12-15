import { Outlet } from 'react-router';

import { HeaderContainer } from '@containers';
import { logout } from '@features';
import { useAppDispatch, useAppSelector } from '@store';

import { StyledMainContent, StyledMainLayoutRoot } from './MainLayout.styles';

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
        <StyledMainLayoutRoot>
            <HeaderContainer
                isAuthenticated={isAuthenticated}
                role={role}
                userName={userName}
                cartItemCount={cartItemCount}
                onLogout={handleLogout}
            />
            <StyledMainContent component="main" maxWidth={false}>
                <Outlet />
            </StyledMainContent>
        </StyledMainLayoutRoot>
    );
};

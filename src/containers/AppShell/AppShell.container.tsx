import { Outlet } from 'react-router';

import { PageContainer } from '@components';
import { HeaderContainer } from '@containers';
import { logout } from '@features';
import { useAppDispatch, useAppSelector } from '@store';

import { StyledAppShell } from './AppShell.styles';

/**
 * Authenticated application shell rendering the shared Header and main PageContainer.
 */
export const AppShell = () => {
    const dispatch = useAppDispatch();
    const { currentUser } = useAppSelector((state) => state.auth);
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
        <StyledAppShell>
            <HeaderContainer
                role={role}
                userName={userName}
                cartItemCount={cartItemCount}
                onLogout={handleLogout}
            />
            <PageContainer>
                <Outlet />
            </PageContainer>
        </StyledAppShell>
    );
};

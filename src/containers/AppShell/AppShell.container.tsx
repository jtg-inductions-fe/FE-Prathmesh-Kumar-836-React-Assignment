import { Outlet } from 'react-router';

import { PageContainer } from '@components';
import { NavbarContainer } from '@containers';

import { ShellRoot } from './AppShell.styles';
import type { AppShellProps } from './AppShell.types';

/**
 * Authenticated application shell rendering the shared Navbar and main PageContainer.
 */
export const AppShell = ({
    role,
    userName,
    cartItemCount = 0,
    onLogout,
}: AppShellProps) => (
    <ShellRoot>
        <NavbarContainer
            role={role}
            userName={userName}
            cartItemCount={cartItemCount}
            onLogout={onLogout}
        />
        <PageContainer>
            <Outlet />
        </PageContainer>
    </ShellRoot>
);

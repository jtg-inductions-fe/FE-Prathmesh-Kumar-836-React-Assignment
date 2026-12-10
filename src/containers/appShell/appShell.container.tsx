import { Outlet } from 'react-router';

import { PageContainer } from '@components';

import { ShellRoot } from './appShell.styles';
import type { AppShellProps } from './appShell.types';
import { NavbarContainer } from '../navbar';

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

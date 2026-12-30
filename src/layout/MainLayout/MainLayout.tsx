import { Outlet } from 'react-router';

import { HeaderContainer } from '@containers';

import { StyledMainContent, StyledMainLayoutRoot } from './MainLayout.styles';

/**
 * Authenticated page layout rendering the shared Header and responsive main content container.
 */
export const MainLayout = () => (
    <StyledMainLayoutRoot>
        <HeaderContainer />
        <StyledMainContent component="main" maxWidth={false}>
            <Outlet />
        </StyledMainContent>
    </StyledMainLayoutRoot>
);

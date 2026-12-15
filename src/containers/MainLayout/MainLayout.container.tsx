import { Outlet } from 'react-router';

import { StyledMainContent, StyledMainLayoutRoot } from './MainLayout.styles';
import { HeaderContainer } from '../Header';

/**
 * Authenticated main layout rendering the shared Header and responsive main content container.
 */
export const MainLayoutContainer = () => (
    <StyledMainLayoutRoot>
        <HeaderContainer />
        <StyledMainContent component="main" maxWidth={false}>
            <Outlet />
        </StyledMainContent>
    </StyledMainLayoutRoot>
);

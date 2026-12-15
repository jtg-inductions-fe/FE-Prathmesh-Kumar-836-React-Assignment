import { Outlet } from 'react-router';

import { HeaderContainer } from '../Header';
import { StyledMainContent, StyledMainLayoutRoot } from './MainLayout.styles';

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

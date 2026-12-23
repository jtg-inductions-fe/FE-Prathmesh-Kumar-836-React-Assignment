import { Outlet } from 'react-router';

import { Box, Container } from '@mui/material';

import { LAYOUT } from '@constants';

import { HeaderContainer } from '../Header';

/**
 * Authenticated main layout rendering the shared Header and responsive main content container.
 */
export const MainLayoutContainer = () => (
    <Box
        sx={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
        }}
    >
        <HeaderContainer />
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

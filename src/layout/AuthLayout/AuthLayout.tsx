import { Outlet } from 'react-router';

import { Stack } from '@mui/material';

import { HeaderContainer } from '@containers';

/**
 * Public authentication page layout rendering the shared Header above auth content.
 */
export const AuthLayout = () => (
    <Stack minHeight="100dvh">
        <HeaderContainer />
        <Outlet />
    </Stack>
);

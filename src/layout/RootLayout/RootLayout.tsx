import { Suspense } from 'react';

import { Outlet } from 'react-router';

import { LoadingState } from '@components';
import { ToastContainer } from '@containers';

/**
 * Top-level route shell providing Suspense fallback and global toast notifications.
 */
export const RootLayout = () => (
    <>
        <Suspense fallback={<LoadingState isFullHeight />}>
            <Outlet />
        </Suspense>
        <ToastContainer />
    </>
);

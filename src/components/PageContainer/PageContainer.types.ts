import type { ReactNode } from 'react';

export type PageContainerProps = {
    children: ReactNode;
    maxWidth?: number | string;
    className?: string;
};

import type { ReactNode } from 'react';

export interface PageContainerProps {
    children: ReactNode;
    maxWidth?: number | string;
    className?: string;
}

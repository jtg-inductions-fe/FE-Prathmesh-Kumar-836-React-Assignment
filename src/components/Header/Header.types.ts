import type { ReactNode } from 'react';

export type HeaderItem = {
    label: string;
    path: string;
};

export type HeaderProps = {
    brandName: string;
    brandPath?: string;
    brandIcon?: ReactNode;
    navItems?: HeaderItem[];
    actions?: ReactNode;
    primaryNavAriaLabel?: string;
    openMenuAriaLabel?: string;
};

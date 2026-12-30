import type { ReactNode } from 'react';

export type StatusStateProps = {
    code?: string;
    title: string;
    description: string;
    icon: ReactNode;
    primaryActionLabel: string;
    handlePrimaryAction: () => void;
    secondaryActionLabel?: string;
    handleSecondaryAction?: () => void;
};

import type { FormEvent, ReactNode } from 'react';

import type { UserRole } from '@features';

export type AuthTab = 'login' | 'signup';

export interface AuthPageProps {
    header: ReactNode;
    activeTab: AuthTab;
    role: UserRole;
    showPassword: boolean;
    onTabChange: (tab: AuthTab) => void;
    onRoleChange: (role: UserRole) => void;
    onTogglePassword: () => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

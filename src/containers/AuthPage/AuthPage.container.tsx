import { useState } from 'react';

import type { FormEvent } from 'react';

import type { AuthTab } from '@components';
import { AuthPage } from '@components';
import type { UserRole } from '@slices';

import { HeaderContainer } from '../Header';

/**
 * Smart authentication page container managing tab, role, and password visibility state.
 */
export const AuthPageContainer = () => {
    const [activeTab, setActiveTab] = useState<AuthTab>('signup');
    const [role, setRole] = useState<UserRole>('customer');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
    };

    const handleTogglePassword = () => {
        setShowPassword((prev) => !prev);
    };

    return (
        <AuthPage
            header={<HeaderContainer />}
            activeTab={activeTab}
            role={role}
            showPassword={showPassword}
            onTabChange={setActiveTab}
            onRoleChange={setRole}
            onTogglePassword={handleTogglePassword}
            onSubmit={handleSubmit}
        />
    );
};

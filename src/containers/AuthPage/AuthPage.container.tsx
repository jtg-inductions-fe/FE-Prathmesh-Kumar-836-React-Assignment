import { useState } from 'react';

import type { AuthTab } from '@components';
import { AuthPage } from '@components';

import { useLoginForm } from '../../hooks/useLoginForm';
import { useSignupForm } from '../../hooks/useSignupForm';
import { HeaderContainer } from '../Header';

/**
 * Smart authentication page container coordinating tab state, password visibility, and login/signup forms.
 */
export const AuthPageContainer = () => {
    const [activeTab, setActiveTab] = useState<AuthTab>('signup');
    const [showPassword, setShowPassword] = useState(false);

    const loginForm = useLoginForm();
    const signupForm = useSignupForm();
    const isSubmitting = loginForm.isSubmitting || signupForm.isSubmitting;

    const handleTabChange = (nextTab: AuthTab) => {
        if (isSubmitting) {
            return;
        }

        setActiveTab(nextTab);
        setShowPassword(false);
        loginForm.reset();
        signupForm.reset();
    };

    const handleTogglePassword = () => {
        setShowPassword((prev) => !prev);
    };

    return (
        <AuthPage
            header={<HeaderContainer />}
            activeTab={activeTab}
            showPassword={showPassword}
            isSubmitting={isSubmitting}
            loginControl={loginForm.control}
            signupControl={signupForm.control}
            onTabChange={handleTabChange}
            onTogglePassword={handleTogglePassword}
            onLoginSubmit={loginForm.handleSubmit}
            onSignupSubmit={signupForm.handleSubmit}
        />
    );
};

import { useState } from 'react';

import { Box, Stack, Tab, Tabs } from '@mui/material';

import { LoginForm, SignupForm } from '@components';
import { useLoginForm, useSignupForm } from '@hooks';

import { AUTH_MESSAGES, AUTH_PAGE } from './AuthPage.constants';
import {
    StyledAuthHeroPanel,
    StyledAuthHeroTitle,
    StyledAuthMain,
    StyledAuthSplitCard,
} from './AuthPage.styles';
import type { AuthTab } from './AuthPage.types';
import { HeaderContainer } from '../Header';

/**
 * Authentication page container coordinating tab state, password visibility, and login/signup forms.
 */
export const AuthPageContainer = () => {
    const [activeTab, setActiveTab] = useState<AuthTab>('signup');
    const [showPassword, setShowPassword] = useState(false);

    const loginForm = useLoginForm({
        ...AUTH_MESSAGES.LOGIN,
        REQUEST_ERROR: AUTH_MESSAGES.REQUEST_ERROR,
    });
    const signupForm = useSignupForm({
        ...AUTH_MESSAGES.SIGNUP,
        REQUEST_ERROR: AUTH_MESSAGES.REQUEST_ERROR,
    });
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
        <Stack minHeight="100dvh">
            <HeaderContainer />

            <StyledAuthMain imageUrl={AUTH_PAGE.HERO_IMAGE_URL}>
                <StyledAuthSplitCard elevation={3}>
                    <StyledAuthHeroPanel imageUrl={AUTH_PAGE.HERO_IMAGE_URL}>
                        <StyledAuthHeroTitle variant="h1">
                            {AUTH_PAGE.HERO_TITLE}
                        </StyledAuthHeroTitle>
                    </StyledAuthHeroPanel>

                    <Stack spacing={4} p={{ xs: 5, sm: 6 }}>
                        <Tabs
                            value={activeTab}
                            onChange={(_event, nextTab: AuthTab) =>
                                handleTabChange(nextTab)
                            }
                            variant="fullWidth"
                            aria-label={AUTH_PAGE.ARIA.AUTH_TABS}
                        >
                            <Tab
                                id="auth-tab-signup"
                                label={AUTH_PAGE.TABS.SIGNUP}
                                value="signup"
                                aria-controls="auth-tabpanel-signup"
                                disabled={isSubmitting}
                            />
                            <Tab
                                id="auth-tab-login"
                                label={AUTH_PAGE.TABS.LOGIN}
                                value="login"
                                aria-controls="auth-tabpanel-login"
                                disabled={isSubmitting}
                            />
                        </Tabs>

                        <Box
                            role="tabpanel"
                            id="auth-tabpanel-signup"
                            aria-labelledby="auth-tab-signup"
                            hidden={activeTab !== 'signup'}
                        >
                            {activeTab === 'signup' && (
                                <SignupForm
                                    control={signupForm.control}
                                    showPassword={showPassword}
                                    isSubmitting={isSubmitting}
                                    onTogglePassword={handleTogglePassword}
                                    onSubmit={signupForm.handleSubmit}
                                />
                            )}
                        </Box>

                        <Box
                            role="tabpanel"
                            id="auth-tabpanel-login"
                            aria-labelledby="auth-tab-login"
                            hidden={activeTab !== 'login'}
                        >
                            {activeTab === 'login' && (
                                <LoginForm
                                    control={loginForm.control}
                                    showPassword={showPassword}
                                    isSubmitting={isSubmitting}
                                    onTogglePassword={handleTogglePassword}
                                    onSubmit={loginForm.handleSubmit}
                                />
                            )}
                        </Box>
                    </Stack>
                </StyledAuthSplitCard>
            </StyledAuthMain>
        </Stack>
    );
};

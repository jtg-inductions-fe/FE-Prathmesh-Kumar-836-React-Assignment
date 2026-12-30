import { useState } from 'react';

import { Box, Stack, Tab, Tabs } from '@mui/material';

import { LoginFormContainer, SignupFormContainer } from '@containers';

import { AUTH_PAGE } from './AuthPage.constants';
import {
    StyledAuthHeroPanel,
    StyledAuthHeroTitle,
    StyledAuthMain,
    StyledAuthSplitCard,
} from './AuthPage.styles';
import type { AuthTab } from './AuthPage.types';

/**
 * Authentication route page providing tabbed access to Sign Up and Login form containers.
 */
export const AuthPage = () => {
    const [activeTab, setActiveTab] = useState<AuthTab>('signup');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleTabChange = (nextTab: AuthTab) => {
        if (isSubmitting) {
            return;
        }

        setActiveTab(nextTab);
    };

    return (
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
                            <SignupFormContainer
                                onSubmittingChange={setIsSubmitting}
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
                            <LoginFormContainer
                                onSubmittingChange={setIsSubmitting}
                            />
                        )}
                    </Box>
                </Stack>
            </StyledAuthSplitCard>
        </StyledAuthMain>
    );
};

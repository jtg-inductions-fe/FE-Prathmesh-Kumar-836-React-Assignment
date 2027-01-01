import { type ComponentType, useState } from 'react';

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

type AuthFormComponentProps = {
    onSubmittingChange: (isSubmitting: boolean) => void;
};

const AUTH_TAB_COMPONENTS: Record<
    AuthTab,
    ComponentType<AuthFormComponentProps>
> = {
    signup: SignupFormContainer,
    login: LoginFormContainer,
};

/**
 * Authentication route page providing tabbed access to Sign Up and Login form containers.
 */
export const AuthPage = () => {
    // States
    const [activeTab, setActiveTab] = useState<AuthTab>('signup');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Handlers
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
                        {AUTH_PAGE.TAB_LIST.map((tab) => (
                            <Tab
                                key={tab.value}
                                id={tab.tabId}
                                label={tab.label}
                                value={tab.value}
                                aria-controls={tab.panelId}
                                disabled={isSubmitting}
                            />
                        ))}
                    </Tabs>

                    {AUTH_PAGE.TAB_LIST.map(({ value, tabId, panelId }) => {
                        const TabContent = AUTH_TAB_COMPONENTS[value];
                        const isActive = activeTab === value;

                        return (
                            <Box
                                key={value}
                                role="tabpanel"
                                id={panelId}
                                aria-labelledby={tabId}
                                hidden={!isActive}
                            >
                                {isActive && (
                                    <TabContent
                                        onSubmittingChange={setIsSubmitting}
                                    />
                                )}
                            </Box>
                        );
                    })}
                </Stack>
            </StyledAuthSplitCard>
        </StyledAuthMain>
    );
};

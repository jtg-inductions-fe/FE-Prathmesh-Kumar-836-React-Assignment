import { Tabs } from '@mui/material';

import { AUTH_PAGE } from './AuthPage.constants';
import {
    StyledAuthFormPanel,
    StyledAuthFormTab,
    StyledAuthHeroPanel,
    StyledAuthHeroTitle,
    StyledAuthMain,
    StyledAuthPageRoot,
    StyledAuthSplitCard,
} from './AuthPage.styles';
import type { AuthPageProps, AuthTab } from './AuthPage.types';
import { LoginForm } from '../LoginForm';
import { SignupForm } from '../SignupForm';

/**
 * Presentational layout for Login and Sign Up with RHF-controlled fields and role selection.
 */
export const AuthPage = ({
    header,
    activeTab,
    showPassword,
    isSubmitting = false,
    loginControl,
    signupControl,
    onTabChange,
    onTogglePassword,
    onLoginSubmit,
    onSignupSubmit,
}: AuthPageProps) => (
    <StyledAuthPageRoot>
        {header}

        <StyledAuthMain imageUrl={AUTH_PAGE.HERO_IMAGE_URL}>
            <StyledAuthSplitCard elevation={0}>
                <StyledAuthHeroPanel imageUrl={AUTH_PAGE.HERO_IMAGE_URL}>
                    <StyledAuthHeroTitle variant="h1">
                        {AUTH_PAGE.HERO_TITLE}
                    </StyledAuthHeroTitle>
                </StyledAuthHeroPanel>

                <StyledAuthFormPanel>
                    <Tabs
                        value={activeTab}
                        onChange={(_event, nextTab: AuthTab) =>
                            onTabChange(nextTab)
                        }
                        variant="fullWidth"
                        aria-label={AUTH_PAGE.ARIA.AUTH_TABS}
                    >
                        <StyledAuthFormTab
                            label={AUTH_PAGE.TABS.SIGNUP}
                            value="signup"
                            disabled={isSubmitting}
                        />
                        <StyledAuthFormTab
                            label={AUTH_PAGE.TABS.LOGIN}
                            value="login"
                            disabled={isSubmitting}
                        />
                    </Tabs>

                    {activeTab === 'signup' ? (
                        <SignupForm
                            control={signupControl}
                            showPassword={showPassword}
                            isSubmitting={isSubmitting}
                            onTogglePassword={onTogglePassword}
                            onSubmit={onSignupSubmit}
                        />
                    ) : (
                        <LoginForm
                            control={loginControl}
                            showPassword={showPassword}
                            isSubmitting={isSubmitting}
                            onTogglePassword={onTogglePassword}
                            onSubmit={onLoginSubmit}
                        />
                    )}
                </StyledAuthFormPanel>
            </StyledAuthSplitCard>
        </StyledAuthMain>
    </StyledAuthPageRoot>
);

import { Controller } from 'react-hook-form';

import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { Button, IconButton, InputAdornment, Tabs } from '@mui/material';

import { AUTH_PAGE } from './AuthPage.constants';
import {
    AuthForm,
    AuthFormPanel,
    AuthFormTab,
    AuthHeroPanel,
    AuthHeroTitle,
    AuthMain,
    AuthMobileTitle,
    AuthPageRoot,
    AuthSplitCard,
} from './AuthPage.styles';
import type { AuthPageProps, AuthTab } from './AuthPage.types';
import { FormTextField } from '../FormTextField';
import { RoleSelector } from '../RoleSelector';

/**
 * Presentational layout for Login and Sign Up with RHF-controlled fields and role selection.
 */
export const AuthPage = ({
    header,
    activeTab,
    showPassword,
    loginControl,
    signupControl,
    onTabChange,
    onTogglePassword,
    onLoginSubmit,
    onSignupSubmit,
}: AuthPageProps) => {
    const isSignup = activeTab === 'signup';
    const passwordType = showPassword ? 'text' : 'password';

    const passwordEndAdornment = (
        <InputAdornment position="end">
            <IconButton
                aria-label={AUTH_PAGE.ARIA.TOGGLE_PASSWORD}
                onClick={onTogglePassword}
                edge="end"
            >
                {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </IconButton>
        </InputAdornment>
    );

    return (
        <AuthPageRoot>
            {header}

            <AuthMain>
                <AuthSplitCard elevation={0}>
                    <AuthHeroPanel imageUrl={AUTH_PAGE.HERO_IMAGE_URL}>
                        <AuthHeroTitle variant="h1">
                            {AUTH_PAGE.HERO_TITLE}
                        </AuthHeroTitle>
                    </AuthHeroPanel>

                    <AuthFormPanel>
                        <AuthMobileTitle variant="h1">
                            {AUTH_PAGE.HERO_TITLE}
                        </AuthMobileTitle>

                        <Tabs
                            value={activeTab}
                            onChange={(_event, nextTab: AuthTab) =>
                                onTabChange(nextTab)
                            }
                            variant="fullWidth"
                            aria-label={AUTH_PAGE.ARIA.AUTH_TABS}
                        >
                            <AuthFormTab
                                label={AUTH_PAGE.TABS.LOGIN}
                                value="login"
                            />
                            <AuthFormTab
                                label={AUTH_PAGE.TABS.SIGNUP}
                                value="signup"
                            />
                        </Tabs>

                        {isSignup ? (
                            <AuthForm noValidate onSubmit={onSignupSubmit}>
                                <Controller
                                    name="role"
                                    control={signupControl}
                                    render={({ field }) => (
                                        <RoleSelector
                                            value={field.value}
                                            onChange={field.onChange}
                                        />
                                    )}
                                />

                                <FormTextField
                                    name="firstName"
                                    control={signupControl}
                                    label={AUTH_PAGE.FIELDS.FIRST_NAME}
                                    autoComplete="given-name"
                                    fullWidth
                                />

                                <FormTextField
                                    name="lastName"
                                    control={signupControl}
                                    label={AUTH_PAGE.FIELDS.LAST_NAME}
                                    autoComplete="family-name"
                                    fullWidth
                                />

                                <FormTextField
                                    name="email"
                                    control={signupControl}
                                    label={AUTH_PAGE.FIELDS.EMAIL}
                                    type="email"
                                    autoComplete="email"
                                    fullWidth
                                />

                                <FormTextField
                                    name="password"
                                    control={signupControl}
                                    label={AUTH_PAGE.FIELDS.PASSWORD}
                                    type={passwordType}
                                    autoComplete="new-password"
                                    fullWidth
                                    slotProps={{
                                        input: {
                                            endAdornment: passwordEndAdornment,
                                        },
                                    }}
                                />

                                <Button
                                    type="submit"
                                    variant="contained"
                                    size="large"
                                    fullWidth
                                >
                                    {AUTH_PAGE.SUBMIT.SIGNUP}
                                </Button>
                            </AuthForm>
                        ) : (
                            <AuthForm noValidate onSubmit={onLoginSubmit}>
                                <FormTextField
                                    name="email"
                                    control={loginControl}
                                    label={AUTH_PAGE.FIELDS.EMAIL}
                                    type="email"
                                    autoComplete="email"
                                    fullWidth
                                />

                                <FormTextField
                                    name="password"
                                    control={loginControl}
                                    label={AUTH_PAGE.FIELDS.PASSWORD}
                                    type={passwordType}
                                    autoComplete="current-password"
                                    fullWidth
                                    slotProps={{
                                        input: {
                                            endAdornment: passwordEndAdornment,
                                        },
                                    }}
                                />

                                <Button
                                    type="submit"
                                    variant="contained"
                                    size="large"
                                    fullWidth
                                >
                                    {AUTH_PAGE.SUBMIT.LOGIN}
                                </Button>
                            </AuthForm>
                        )}
                    </AuthFormPanel>
                </AuthSplitCard>
            </AuthMain>
        </AuthPageRoot>
    );
};

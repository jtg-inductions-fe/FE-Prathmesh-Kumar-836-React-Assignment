import { Controller } from 'react-hook-form';

import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { Button, IconButton, InputAdornment, Tabs } from '@mui/material';

import { AUTH_PAGE } from './AuthPage.constants';
import {
    StyledAuthForm,
    StyledAuthFormPanel,
    StyledAuthFormTab,
    StyledAuthHeroPanel,
    StyledAuthHeroTitle,
    StyledAuthMain,
    StyledAuthPageRoot,
    StyledAuthSplitCard,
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
        <StyledAuthPageRoot>
            {header}

            <StyledAuthMain>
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
                            />
                            <StyledAuthFormTab
                                label={AUTH_PAGE.TABS.LOGIN}
                                value="login"
                            />
                        </Tabs>

                        {isSignup ? (
                            <StyledAuthForm
                                component="form"
                                noValidate
                                onSubmit={onSignupSubmit}
                            >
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
                                    required
                                    fullWidth
                                />

                                <FormTextField
                                    name="lastName"
                                    control={signupControl}
                                    label={AUTH_PAGE.FIELDS.LAST_NAME}
                                    autoComplete="family-name"
                                    required
                                    fullWidth
                                />

                                <FormTextField
                                    name="email"
                                    control={signupControl}
                                    label={AUTH_PAGE.FIELDS.EMAIL}
                                    type="email"
                                    autoComplete="email"
                                    required
                                    fullWidth
                                />

                                <FormTextField
                                    name="password"
                                    control={signupControl}
                                    label={AUTH_PAGE.FIELDS.PASSWORD}
                                    type={passwordType}
                                    autoComplete="new-password"
                                    required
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
                            </StyledAuthForm>
                        ) : (
                            <StyledAuthForm
                                component="form"
                                noValidate
                                onSubmit={onLoginSubmit}
                            >
                                <FormTextField
                                    name="email"
                                    control={loginControl}
                                    label={AUTH_PAGE.FIELDS.EMAIL}
                                    type="email"
                                    autoComplete="email"
                                    required
                                    fullWidth
                                />

                                <FormTextField
                                    name="password"
                                    control={loginControl}
                                    label={AUTH_PAGE.FIELDS.PASSWORD}
                                    type={passwordType}
                                    autoComplete="current-password"
                                    required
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
                            </StyledAuthForm>
                        )}
                    </StyledAuthFormPanel>
                </StyledAuthSplitCard>
            </StyledAuthMain>
        </StyledAuthPageRoot>
    );
};

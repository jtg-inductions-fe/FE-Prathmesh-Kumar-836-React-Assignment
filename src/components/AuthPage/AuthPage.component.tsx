import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import {
    Button,
    IconButton,
    InputAdornment,
    Tabs,
    TextField,
} from '@mui/material';

import { AUTH_PAGE } from './AuthPage.constants';
import {
    AuthForm,
    AuthFormPanel,
    AuthFormTab,
    AuthHeroPanel,
    AuthHeroTitle,
    AuthMain,
    AuthPageRoot,
    AuthSplitCard,
} from './AuthPage.styles';
import type { AuthPageProps, AuthTab } from './AuthPage.types';
import { RoleSelector } from '../RoleSelector';

/**
 * Presentational layout for Login and Sign Up with responsive split card and role selection.
 */
export const AuthPage = ({
    header,
    activeTab,
    role,
    showPassword,
    onTabChange,
    onRoleChange,
    onTogglePassword,
    onSubmit,
}: AuthPageProps) => {
    const isSignup = activeTab === 'signup';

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

                        <AuthForm onSubmit={onSubmit}>
                            {isSignup && (
                                <RoleSelector
                                    value={role}
                                    onChange={onRoleChange}
                                />
                            )}

                            {isSignup && (
                                <TextField
                                    label={AUTH_PAGE.FIELDS.FIRST_NAME}
                                    fullWidth
                                />
                            )}

                            {isSignup && (
                                <TextField
                                    label={AUTH_PAGE.FIELDS.LAST_NAME}
                                    fullWidth
                                />
                            )}

                            <TextField
                                label={AUTH_PAGE.FIELDS.EMAIL}
                                type="email"
                                fullWidth
                            />

                            <TextField
                                label={AUTH_PAGE.FIELDS.PASSWORD}
                                type={showPassword ? 'text' : 'password'}
                                fullWidth
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label={
                                                        AUTH_PAGE.ARIA
                                                            .TOGGLE_PASSWORD
                                                    }
                                                    onClick={onTogglePassword}
                                                    edge="end"
                                                >
                                                    {showPassword ? (
                                                        <VisibilityOffIcon />
                                                    ) : (
                                                        <VisibilityIcon />
                                                    )}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                fullWidth
                            >
                                {isSignup
                                    ? AUTH_PAGE.SUBMIT.SIGNUP
                                    : AUTH_PAGE.SUBMIT.LOGIN}
                            </Button>
                        </AuthForm>
                    </AuthFormPanel>
                </AuthSplitCard>
            </AuthMain>
        </AuthPageRoot>
    );
};

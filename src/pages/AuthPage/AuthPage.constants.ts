import type { AuthTab } from './AuthPage.types';

export const AUTH_PAGE = {
    HERO_TITLE: 'One platform for food lovers & restaurant partners',
    HERO_IMAGE_URL:
        'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80',
    TAB_LIST: [
        {
            value: 'signup',
            label: 'Sign Up',
            tabId: 'auth-tab-signup',
            panelId: 'auth-tabpanel-signup',
        },
        {
            value: 'login',
            label: 'Login',
            tabId: 'auth-tab-login',
            panelId: 'auth-tabpanel-login',
        },
    ] satisfies ReadonlyArray<{
        value: AuthTab;
        label: string;
        tabId: string;
        panelId: string;
    }>,
    ARIA: {
        AUTH_TABS: 'Authentication mode',
    },
} as const;

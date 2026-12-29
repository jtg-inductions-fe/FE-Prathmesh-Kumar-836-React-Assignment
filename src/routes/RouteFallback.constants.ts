export const ROUTE_FALLBACK_COPY = {
    NOT_FOUND: {
        CODE: '404',
        TITLE: 'Page not found',
        DESCRIPTION:
            'The page you are looking for does not exist or may have been moved.',
    },
    ERROR: {
        CODE: 'Oops',
        TITLE: 'Something went wrong',
        DESCRIPTION:
            'An unexpected error occurred while loading this page. Please try again.',
    },
    ACTIONS: {
        GO_HOME: 'Go to Home',
        RELOAD: 'Try Again',
    },
} as const;

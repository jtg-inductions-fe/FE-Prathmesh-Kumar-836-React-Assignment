import { isRouteErrorResponse, useNavigate, useRouteError } from 'react-router';

import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined';
import SearchOffOutlinedIcon from '@mui/icons-material/SearchOffOutlined';

import { StatusPage } from '@components';
import { ROUTES } from '@constants';

import { ROUTE_FALLBACK_COPY } from './RouteFallback.constants';

const useGoHomeHandler = () => {
    const navigate = useNavigate();

    return () => {
        void navigate(ROUTES.ROOT, { replace: true });
    };
};

/**
 * Fallback view rendered for unmatched routes (`*`).
 */
export const NotFoundPage = () => {
    const handleGoHome = useGoHomeHandler();

    return (
        <StatusPage
            code={ROUTE_FALLBACK_COPY.NOT_FOUND.CODE}
            title={ROUTE_FALLBACK_COPY.NOT_FOUND.TITLE}
            description={ROUTE_FALLBACK_COPY.NOT_FOUND.DESCRIPTION}
            icon={<SearchOffOutlinedIcon fontSize="large" />}
            primaryActionLabel={ROUTE_FALLBACK_COPY.ACTIONS.GO_HOME}
            handlePrimaryAction={handleGoHome}
        />
    );
};

/**
 * Route error boundary view rendered via `errorElement` in the data router.
 */
export const ErrorPage = () => {
    const error = useRouteError();
    const navigate = useNavigate();
    const handleGoHome = useGoHomeHandler();

    const isNotFoundError = isRouteErrorResponse(error) && error.status === 404;
    const copy = isNotFoundError
        ? ROUTE_FALLBACK_COPY.NOT_FOUND
        : ROUTE_FALLBACK_COPY.ERROR;

    let description: string = copy.DESCRIPTION;
    if (!isNotFoundError) {
        if (error instanceof Error && error.message) {
            description = error.message;
        } else if (isRouteErrorResponse(error) && error.statusText) {
            description = error.statusText;
        }
    }

    const handleReload = () => {
        void navigate(0);
    };

    return (
        <StatusPage
            code={copy.CODE}
            title={copy.TITLE}
            description={description}
            icon={
                isNotFoundError ? (
                    <SearchOffOutlinedIcon fontSize="large" />
                ) : (
                    <ErrorOutlineOutlinedIcon fontSize="large" />
                )
            }
            primaryActionLabel={ROUTE_FALLBACK_COPY.ACTIONS.GO_HOME}
            handlePrimaryAction={handleGoHome}
            secondaryActionLabel={
                isNotFoundError ? undefined : ROUTE_FALLBACK_COPY.ACTIONS.RELOAD
            }
            handleSecondaryAction={isNotFoundError ? undefined : handleReload}
        />
    );
};

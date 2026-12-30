import { isRouteErrorResponse, useNavigate, useRouteError } from 'react-router';

import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined';
import SearchOffOutlinedIcon from '@mui/icons-material/SearchOffOutlined';

import { StatusState } from '@components';
import { ROUTES } from '@constants';

import { ERROR_PAGE } from './ErrorPage.constants';

/**
 * Route error boundary page rendered via `errorElement` in the data router.
 */
export const ErrorPage = () => {
    const error = useRouteError();
    const navigate = useNavigate();

    const isNotFoundError = isRouteErrorResponse(error) && error.status === 404;
    const copy = isNotFoundError ? ERROR_PAGE.NOT_FOUND : ERROR_PAGE.GENERIC;

    let description: string = copy.DESCRIPTION;
    if (!isNotFoundError) {
        if (error instanceof Error && error.message) {
            description = error.message;
        } else if (isRouteErrorResponse(error) && error.statusText) {
            description = error.statusText;
        }
    }

    const handleGoHome = () => {
        void navigate(ROUTES.ROOT, { replace: true });
    };

    const handleReload = () => {
        void navigate(0);
    };

    return (
        <StatusState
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
            primaryActionLabel={ERROR_PAGE.ACTIONS.GO_HOME}
            handlePrimaryAction={handleGoHome}
            secondaryActionLabel={
                isNotFoundError ? undefined : ERROR_PAGE.ACTIONS.RELOAD
            }
            handleSecondaryAction={isNotFoundError ? undefined : handleReload}
        />
    );
};

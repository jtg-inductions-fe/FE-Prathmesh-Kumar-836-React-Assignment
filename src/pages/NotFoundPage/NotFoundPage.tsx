import { useNavigate } from 'react-router';

import { SearchOffOutlined } from '@mui/icons-material';

import { StatusState } from '@components';
import { ROUTES } from '@constants';

import { NOT_FOUND_PAGE } from './NotFoundPage.constants';

/**
 * Page rendered for unmatched routes (`*`).
 */
export const NotFoundPage = () => {
    // Hooks
    const navigate = useNavigate();

    // Handlers
    const handleGoHome = () => {
        void navigate(ROUTES.ROOT, { replace: true });
    };

    return (
        <StatusState
            code={NOT_FOUND_PAGE.CODE}
            title={NOT_FOUND_PAGE.TITLE}
            description={NOT_FOUND_PAGE.DESCRIPTION}
            icon={<SearchOffOutlined fontSize="large" />}
            primaryActionLabel={NOT_FOUND_PAGE.GO_HOME_LABEL}
            handlePrimaryAction={handleGoHome}
        />
    );
};

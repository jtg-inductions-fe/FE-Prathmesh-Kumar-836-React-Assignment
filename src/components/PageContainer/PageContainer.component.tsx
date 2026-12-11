import { StyledPageContainer } from './PageContainer.styles';
import type { PageContainerProps } from './PageContainer.types';

/**
 * Centered and responsive page wrapper accross different breakpoints
 */
export const PageContainer = ({
    children,
    maxWidth,
    className,
}: PageContainerProps) => (
    <StyledPageContainer maxContentWidth={maxWidth} className={className}>
        {children}
    </StyledPageContainer>
);

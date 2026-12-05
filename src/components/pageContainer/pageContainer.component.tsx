import { StyledPageContainer } from './pageContainer.styles';
import type { PageContainerProps } from './pageContainer.types';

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

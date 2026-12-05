import { StyledSurfaceCard } from './surfaceCard.styles';
import type { SurfaceCardProps } from './surfaceCard.types';

/**
 * Elevated white card container with ZestPlate border, radius, and subtle shadow.
 */
export const SurfaceCard = ({ children, className }: SurfaceCardProps) => (
    <StyledSurfaceCard elevation={0} className={className}>
        {children}
    </StyledSurfaceCard>
);

import { StyledSurfaceCard } from './SurfaceCard.styles';
import type { SurfaceCardProps } from './SurfaceCard.types';

/**
 * Elevated white card container with ZestPlate border, radius, and subtle shadow.
 */
export const SurfaceCard = ({ children, className }: SurfaceCardProps) => (
    <StyledSurfaceCard elevation={0} className={className}>
        {children}
    </StyledSurfaceCard>
);

import { DIETARY_EMBLEM_DEFAULTS } from './DietaryEmblem.constants';
import { StyledDietaryGroup, StyledDietaryIcon } from './DietaryEmblem.styles';
import type { DietaryEmblemProps } from './DietaryEmblem.types';

const DietarySquare = ({ isVeg }: { isVeg: boolean }) => (
    <StyledDietaryIcon isVeg={isVeg} viewBox="0 0 16 16" aria-hidden="true">
        <rect
            x="1"
            y="1"
            width="14"
            height="14"
            rx="2.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
        />
        <circle cx="8" cy="8" r="3.5" fill="currentColor" />
    </StyledDietaryIcon>
);

/**
 * Accessible Indian-standard veg / non-veg dietary indicator emblem(s).
 */
export const DietaryEmblem = ({
    dietaryType,
    ariaLabel = DIETARY_EMBLEM_DEFAULTS.ARIA[dietaryType],
}: DietaryEmblemProps) => {
    const showVeg = dietaryType === 'veg' || dietaryType === 'both';
    const showNonVeg = dietaryType === 'non-veg' || dietaryType === 'both';

    return (
        <StyledDietaryGroup role="img" aria-label={ariaLabel}>
            {showVeg && <DietarySquare isVeg />}
            {showNonVeg && <DietarySquare isVeg={false} />}
        </StyledDietaryGroup>
    );
};

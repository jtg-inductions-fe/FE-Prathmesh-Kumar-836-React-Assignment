import type { ElementType } from 'react';
import { NavLink } from 'react-router';

import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { Typography } from '@mui/material';

import { RESTAURANT_CARD_DEFAULTS } from './RestaurantCard.constants';
import {
    StyledCardActionArea,
    StyledCardContent,
    StyledCardMedia,
    StyledCardMediaWrapper,
    StyledCardOverlayActions,
    StyledCardOverlayButton,
    StyledCuisinesText,
    StyledDietaryGroup,
    StyledDietaryIcon,
    StyledMetaRow,
    StyledRatingBadge,
    StyledRatingIcon,
    StyledRatingText,
    StyledRestaurantCard,
    StyledRestaurantName,
    StyledStatusText,
    StyledTitleRow,
} from './RestaurantCard.styles';
import type { RestaurantCardProps } from './RestaurantCard.types';

const DietaryEmblem = ({ isVeg }: { isVeg: boolean }) => (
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
 * Reusable restaurant summary card displaying media, rating badge, dietary emblem, and store status.
 */
export const RestaurantCard = ({
    name,
    cuisines,
    rating,
    deliveryTimeLabel,
    dietaryType,
    imageUrl,
    isOpen,
    detailsPath,
    openLabel = RESTAURANT_CARD_DEFAULTS.OPEN_LABEL,
    closedLabel = RESTAURANT_CARD_DEFAULTS.CLOSED_LABEL,
    onEdit,
    onDelete,
    editAriaLabel = RESTAURANT_CARD_DEFAULTS.EDIT_ARIA(name),
    deleteAriaLabel = RESTAURANT_CARD_DEFAULTS.DELETE_ARIA(name),
}: RestaurantCardProps) => {
    const showVeg = dietaryType === 'veg' || dietaryType === 'both';
    const showNonVeg = dietaryType === 'non-veg' || dietaryType === 'both';
    const hasOverlayActions = Boolean(onEdit || onDelete);

    return (
        <StyledRestaurantCard>
            <StyledCardActionArea<ElementType>
                component={NavLink}
                to={detailsPath}
            >
                <StyledCardMediaWrapper>
                    <StyledCardMedia
                        component="img"
                        image={imageUrl}
                        alt={name}
                    />
                    <StyledRatingBadge elevation={0}>
                        <StyledRatingText variant="caption">
                            {rating.toFixed(1)}
                        </StyledRatingText>
                        <StyledRatingIcon aria-hidden="true" />
                    </StyledRatingBadge>
                </StyledCardMediaWrapper>

                <StyledCardContent>
                    <StyledTitleRow>
                        <StyledRestaurantName variant="h4" component="h2">
                            {name}
                        </StyledRestaurantName>

                        <StyledDietaryGroup
                            role="img"
                            aria-label={
                                RESTAURANT_CARD_DEFAULTS.DIETARY_ARIA[
                                    dietaryType
                                ]
                            }
                        >
                            {showVeg && <DietaryEmblem isVeg />}
                            {showNonVeg && <DietaryEmblem isVeg={false} />}
                        </StyledDietaryGroup>
                    </StyledTitleRow>

                    <StyledCuisinesText variant="body2" color="text.secondary">
                        {cuisines.join(' • ')}
                    </StyledCuisinesText>

                    <StyledMetaRow>
                        <Typography variant="body2" color="text.secondary">
                            {deliveryTimeLabel}
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            aria-hidden="true"
                        >
                            •
                        </Typography>
                        <StyledStatusText variant="body2" isOpen={isOpen}>
                            {isOpen ? openLabel : closedLabel}
                        </StyledStatusText>
                    </StyledMetaRow>
                </StyledCardContent>
            </StyledCardActionArea>

            {hasOverlayActions && (
                <StyledCardOverlayActions>
                    {onEdit && (
                        <StyledCardOverlayButton
                            size="small"
                            aria-label={editAriaLabel}
                            onClick={onEdit}
                        >
                            <EditOutlinedIcon fontSize="small" />
                        </StyledCardOverlayButton>
                    )}
                    {onDelete && (
                        <StyledCardOverlayButton
                            size="small"
                            isDestructive
                            aria-label={deleteAriaLabel}
                            onClick={onDelete}
                        >
                            <DeleteOutlineOutlinedIcon fontSize="small" />
                        </StyledCardOverlayButton>
                    )}
                </StyledCardOverlayActions>
            )}
        </StyledRestaurantCard>
    );
};

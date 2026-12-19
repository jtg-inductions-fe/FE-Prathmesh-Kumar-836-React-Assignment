import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import { Typography } from '@mui/material';

import {
    StyledBannerActions,
    StyledBannerBody,
    StyledBannerCard,
    StyledBannerInfo,
    StyledBannerMedia,
    StyledBannerMetaRow,
    StyledBannerRatingBadge,
    StyledBannerRatingIcon,
    StyledBannerRatingText,
    StyledBannerTitle,
    StyledBannerTitleRow,
} from './RestaurantBanner.styles';
import type { RestaurantBannerProps } from './RestaurantBanner.types';
import { DietaryEmblem } from '../DietaryEmblem';

/**
 * Responsive restaurant details banner showing hero photo, name, rating, dietary indicators, address, and hours.
 */
export const RestaurantBanner = ({
    name,
    address,
    rating,
    dietaryType,
    imageUrl,
    hoursSummary,
    cuisines,
    deliveryTimeLabel,
    actions,
}: RestaurantBannerProps) => {
    const metaDetails = [
        cuisines && cuisines.length > 0 ? cuisines.join(' • ') : null,
        deliveryTimeLabel ?? null,
    ]
        .filter(Boolean)
        .join(' • ');

    return (
        <StyledBannerCard>
            <StyledBannerMedia component="img" image={imageUrl} alt={name} />

            <StyledBannerBody>
                <StyledBannerInfo>
                    <StyledBannerTitleRow>
                        <StyledBannerTitle variant="h2" component="h1">
                            {name}
                        </StyledBannerTitle>

                        <StyledBannerRatingBadge elevation={0}>
                            <StyledBannerRatingText variant="caption">
                                {rating.toFixed(1)}
                            </StyledBannerRatingText>
                            <StyledBannerRatingIcon aria-hidden="true" />
                        </StyledBannerRatingBadge>

                        <DietaryEmblem dietaryType={dietaryType} />
                    </StyledBannerTitleRow>

                    {metaDetails && (
                        <Typography variant="body2" color="text.secondary">
                            {metaDetails}
                        </Typography>
                    )}

                    <StyledBannerMetaRow>
                        <LocationOnOutlinedIcon fontSize="small" />
                        <Typography variant="body2" color="text.secondary">
                            {address}
                        </Typography>
                    </StyledBannerMetaRow>

                    <StyledBannerMetaRow>
                        <AccessTimeOutlinedIcon fontSize="small" />
                        <Typography variant="body2" color="text.secondary">
                            {hoursSummary}
                        </Typography>
                    </StyledBannerMetaRow>
                </StyledBannerInfo>

                {actions && (
                    <StyledBannerActions>{actions}</StyledBannerActions>
                )}
            </StyledBannerBody>
        </StyledBannerCard>
    );
};

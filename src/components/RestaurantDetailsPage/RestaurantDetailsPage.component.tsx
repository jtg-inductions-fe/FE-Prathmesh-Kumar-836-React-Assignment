import type { ElementType, SyntheticEvent } from 'react';
import { NavLink } from 'react-router';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import RestaurantMenuOutlinedIcon from '@mui/icons-material/RestaurantMenuOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

import { RESTAURANT_DETAILS_DEFAULTS } from './RestaurantDetailsPage.constants';
import {
    StyledBackButton,
    StyledCategoryTab,
    StyledCategoryTabs,
    StyledDetailsRoot,
    StyledMenuGrid,
    StyledMobileCartBar,
    StyledMobileCartButton,
    StyledMobileCartLabel,
    StyledMobileCartText,
    StyledTabsContainer,
} from './RestaurantDetailsPage.styles';
import type { RestaurantDetailsPageProps } from './RestaurantDetailsPage.types';
import { EmptyState } from '../EmptyState';
import { MenuItemCard } from '../MenuItemCard';
import { RestaurantBanner } from '../RestaurantBanner';

/**
 * Shared restaurant details and categorized menu layout with mobile cart bar.
 */
export const RestaurantDetailsPage = ({
    restaurant,
    bannerActions,
    categories,
    activeCategory,
    onCategoryChange,
    menuItems,
    backPath,
    onBackClick,
    cartItemCount = 0,
    cartPath,
    backLabel = RESTAURANT_DETAILS_DEFAULTS.BACK_TO_RESTAURANTS,
    menuTabsAriaLabel = RESTAURANT_DETAILS_DEFAULTS.MENU_TABS_ARIA,
    notFoundTitle = RESTAURANT_DETAILS_DEFAULTS.NOT_FOUND_TITLE,
    notFoundDescription = RESTAURANT_DETAILS_DEFAULTS.NOT_FOUND_DESCRIPTION,
    emptyCategoryTitle = RESTAURANT_DETAILS_DEFAULTS.EMPTY_CATEGORY_TITLE,
    emptyCategoryDescription = RESTAURANT_DETAILS_DEFAULTS.EMPTY_CATEGORY_DESCRIPTION,
}: RestaurantDetailsPageProps) => {
    const showMobileCartBar = Boolean(cartPath && cartItemCount > 0);

    const handleTabChange = (_event: SyntheticEvent, nextCategory: string) => {
        onCategoryChange(nextCategory);
    };

    if (!restaurant) {
        return (
            <StyledDetailsRoot>
                <EmptyState
                    title={notFoundTitle}
                    description={notFoundDescription}
                    actionLabel={backLabel}
                    handleAction={onBackClick}
                />
            </StyledDetailsRoot>
        );
    }

    return (
        <>
            <StyledDetailsRoot hasMobileCartBar={showMobileCartBar}>
                <StyledBackButton
                    component={NavLink}
                    to={backPath}
                    startIcon={<ArrowBackIcon fontSize="small" />}
                    size="small"
                >
                    {backLabel}
                </StyledBackButton>

                <RestaurantBanner {...restaurant} actions={bannerActions} />

                <StyledTabsContainer elevation={0}>
                    <StyledCategoryTabs
                        value={activeCategory}
                        onChange={handleTabChange}
                        variant="scrollable"
                        scrollButtons="auto"
                        aria-label={menuTabsAriaLabel}
                    >
                        {categories.map((category) => (
                            <StyledCategoryTab
                                key={category}
                                label={category}
                                value={category}
                            />
                        ))}
                    </StyledCategoryTabs>
                </StyledTabsContainer>

                {menuItems.length === 0 ? (
                    <EmptyState
                        title={emptyCategoryTitle}
                        description={emptyCategoryDescription}
                        icon={<RestaurantMenuOutlinedIcon fontSize="medium" />}
                    />
                ) : (
                    <StyledMenuGrid>
                        {menuItems.map(({ id, ...itemProps }) => (
                            <MenuItemCard key={id} {...itemProps} />
                        ))}
                    </StyledMenuGrid>
                )}
            </StyledDetailsRoot>

            {showMobileCartBar && cartPath && (
                <StyledMobileCartBar elevation={4}>
                    <StyledMobileCartButton<ElementType>
                        component={NavLink}
                        to={cartPath}
                        endIcon={<ArrowForwardIcon fontSize="small" />}
                    >
                        <StyledMobileCartLabel>
                            <ShoppingCartOutlinedIcon fontSize="small" />
                            <StyledMobileCartText>
                                {RESTAURANT_DETAILS_DEFAULTS.VIEW_CART_LABEL(
                                    cartItemCount,
                                )}
                            </StyledMobileCartText>
                        </StyledMobileCartLabel>
                    </StyledMobileCartButton>
                </StyledMobileCartBar>
            )}
        </>
    );
};

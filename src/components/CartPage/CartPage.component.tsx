import { NavLink } from 'react-router';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Button, Divider, Typography } from '@mui/material';

import { CART_PAGE_TEXT } from './CartPage.constants';
import {
    StyledActionLinkButton,
    StyledBackButton,
    StyledCartContentGrid,
    StyledCartHeader,
    StyledCartHeadingGroup,
    StyledCartItemBody,
    StyledCartItemCard,
    StyledCartItemFooter,
    StyledCartItemMedia,
    StyledCartItemTitle,
    StyledCartItemTitleRow,
    StyledCartItemTop,
    StyledCartList,
    StyledCartRoot,
    StyledQuantityChip,
    StyledSummaryActions,
    StyledSummaryCard,
    StyledSummaryRow,
} from './CartPage.styles';
import type { CartPageProps } from './CartPage.types';
import { DietaryEmblem } from '../DietaryEmblem';
import { EmptyState } from '../EmptyState';

/**
 * Customer cart page presenting active cart items, remove controls, summary, and empty-cart state.
 */
export const CartPage = ({
    restaurantName,
    restaurantPath,
    items,
    totalItemsCount,
    backPath,
    onRemoveItem,
    onClearCart,
    onBrowseRestaurants,
}: CartPageProps) => {
    if (items.length === 0) {
        return (
            <StyledCartRoot>
                <StyledBackButton
                    component={NavLink}
                    to={backPath}
                    startIcon={<ArrowBackIcon fontSize="small" />}
                    size="small"
                >
                    {CART_PAGE_TEXT.BACK_TO_RESTAURANTS}
                </StyledBackButton>

                <EmptyState
                    title={CART_PAGE_TEXT.EMPTY_TITLE}
                    description={CART_PAGE_TEXT.EMPTY_DESCRIPTION}
                    icon={<ShoppingCartOutlinedIcon fontSize="medium" />}
                    actionLabel={CART_PAGE_TEXT.BROWSE_LABEL}
                    handleAction={onBrowseRestaurants}
                />
            </StyledCartRoot>
        );
    }

    return (
        <StyledCartRoot>
            <StyledBackButton
                component={NavLink}
                to={backPath}
                startIcon={<ArrowBackIcon fontSize="small" />}
                size="small"
            >
                {CART_PAGE_TEXT.BACK_TO_RESTAURANTS}
            </StyledBackButton>

            <StyledCartHeader>
                <StyledCartHeadingGroup>
                    <Typography variant="h2" component="h1">
                        {CART_PAGE_TEXT.TITLE}
                    </Typography>
                    {restaurantName && (
                        <Typography variant="body2" color="text.secondary">
                            {`${CART_PAGE_TEXT.ORDERING_FROM} ${restaurantName}`}
                        </Typography>
                    )}
                </StyledCartHeadingGroup>

                <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    startIcon={<DeleteOutlineOutlinedIcon fontSize="small" />}
                    onClick={onClearCart}
                >
                    {CART_PAGE_TEXT.CLEAR_CART_LABEL}
                </Button>
            </StyledCartHeader>

            <StyledCartContentGrid>
                <StyledCartList>
                    {items.map((item) => (
                        <StyledCartItemCard
                            key={item.menuItemId}
                            variant="outlined"
                        >
                            <StyledCartItemMedia
                                component="img"
                                image={item.imageUrl}
                                alt={item.name}
                            />

                            <StyledCartItemBody>
                                <StyledCartItemTop>
                                    <StyledCartItemTitleRow>
                                        <DietaryEmblem
                                            dietaryType={
                                                item.isVeg ? 'veg' : 'non-veg'
                                            }
                                        />
                                        <StyledCartItemTitle
                                            variant="subtitle1"
                                            component="h2"
                                        >
                                            {item.name}
                                        </StyledCartItemTitle>
                                    </StyledCartItemTitleRow>

                                    <Typography
                                        variant="subtitle2"
                                        fontWeight={700}
                                    >
                                        {`${CART_PAGE_TEXT.CURRENCY_SYMBOL}${item.price}`}
                                    </Typography>
                                </StyledCartItemTop>

                                <StyledCartItemFooter>
                                    <StyledQuantityChip
                                        label={CART_PAGE_TEXT.QUANTITY_LABEL(
                                            item.quantity,
                                        )}
                                        size="small"
                                        variant="outlined"
                                    />

                                    <Button
                                        size="small"
                                        color="error"
                                        startIcon={
                                            <DeleteOutlineOutlinedIcon fontSize="small" />
                                        }
                                        onClick={() =>
                                            onRemoveItem(item.menuItemId)
                                        }
                                        aria-label={CART_PAGE_TEXT.REMOVE_ITEM_ARIA(
                                            item.name,
                                        )}
                                    >
                                        {CART_PAGE_TEXT.REMOVE_LABEL}
                                    </Button>
                                </StyledCartItemFooter>
                            </StyledCartItemBody>
                        </StyledCartItemCard>
                    ))}
                </StyledCartList>

                <StyledSummaryCard variant="outlined">
                    <Typography variant="h4" component="h2">
                        {CART_PAGE_TEXT.SUMMARY_TITLE}
                    </Typography>

                    <Divider />

                    <StyledSummaryRow>
                        <Typography variant="body2" color="text.secondary">
                            {CART_PAGE_TEXT.ITEMS_IN_CART_LABEL}
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                            {CART_PAGE_TEXT.ITEM_COUNT_LABEL(totalItemsCount)}
                        </Typography>
                    </StyledSummaryRow>

                    {restaurantPath && (
                        <StyledSummaryActions>
                            <StyledActionLinkButton
                                component={NavLink}
                                to={restaurantPath}
                                variant="outlined"
                                fullWidth
                            >
                                {CART_PAGE_TEXT.ADD_MORE_ITEMS}
                            </StyledActionLinkButton>
                        </StyledSummaryActions>
                    )}
                </StyledSummaryCard>
            </StyledCartContentGrid>
        </StyledCartRoot>
    );
};

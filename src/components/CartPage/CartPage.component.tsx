import { NavLink } from 'react-router';

import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import RemoveIcon from '@mui/icons-material/Remove';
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
    StyledMobileCheckoutBar,
    StyledMobileCheckoutContent,
    StyledMobileTotalGroup,
    StyledQuantityStepper,
    StyledQuantityText,
    StyledStepperButton,
    StyledSummaryActions,
    StyledSummaryCard,
    StyledSummaryLabelGroup,
    StyledSummaryRow,
} from './CartPage.styles';
import type { CartPageProps } from './CartPage.types';
import { DietaryEmblem } from '../DietaryEmblem';
import { EmptyState } from '../EmptyState';

/**
 * Customer cart page presenting active cart items, quantity updates, subtotal calculation, and empty-cart state.
 */
export const CartPage = ({
    restaurantName,
    restaurantPath,
    items,
    totalItemsCount,
    subtotal,
    bookingFee,
    totalAmount,
    paymentMethodLabel,
    backPath,
    onIncrementItem,
    onDecrementItem,
    onRemoveItem,
    onClearCart,
    onPlaceOrder,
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
        <>
            <StyledCartRoot hasMobileCheckoutBar>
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
                        startIcon={
                            <DeleteOutlineOutlinedIcon fontSize="small" />
                        }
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
                                                    item.isVeg
                                                        ? 'veg'
                                                        : 'non-veg'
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
                                            {`${CART_PAGE_TEXT.CURRENCY_SYMBOL}${item.lineTotal}`}
                                        </Typography>
                                    </StyledCartItemTop>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        {CART_PAGE_TEXT.UNIT_PRICE_LABEL(
                                            item.price,
                                        )}
                                    </Typography>

                                    <StyledCartItemFooter>
                                        <StyledQuantityStepper>
                                            <StyledStepperButton
                                                size="small"
                                                aria-label={CART_PAGE_TEXT.DECREASE_QUANTITY_ARIA(
                                                    item.name,
                                                )}
                                                onClick={() =>
                                                    onDecrementItem(
                                                        item.menuItemId,
                                                    )
                                                }
                                            >
                                                <RemoveIcon fontSize="small" />
                                            </StyledStepperButton>

                                            <StyledQuantityText variant="body2">
                                                {item.quantity}
                                            </StyledQuantityText>

                                            <StyledStepperButton
                                                size="small"
                                                disabled={
                                                    item.quantity >= item.stock
                                                }
                                                aria-label={CART_PAGE_TEXT.INCREASE_QUANTITY_ARIA(
                                                    item.name,
                                                )}
                                                onClick={() =>
                                                    onIncrementItem(
                                                        item.menuItemId,
                                                    )
                                                }
                                            >
                                                <AddIcon fontSize="small" />
                                            </StyledStepperButton>
                                        </StyledQuantityStepper>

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
                                {CART_PAGE_TEXT.ITEM_COUNT_LABEL(
                                    totalItemsCount,
                                )}
                            </Typography>
                        </StyledSummaryRow>

                        <StyledSummaryRow>
                            <Typography variant="body2" color="text.secondary">
                                {CART_PAGE_TEXT.SUBTOTAL_LABEL}
                            </Typography>
                            <Typography variant="body2" fontWeight={600}>
                                {`${CART_PAGE_TEXT.CURRENCY_SYMBOL}${subtotal}`}
                            </Typography>
                        </StyledSummaryRow>

                        <StyledSummaryRow>
                            <StyledSummaryLabelGroup>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {CART_PAGE_TEXT.BOOKING_FEE_LABEL}
                                </Typography>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    {CART_PAGE_TEXT.BOOKING_FEE_HINT}
                                </Typography>
                            </StyledSummaryLabelGroup>
                            <Typography variant="body2" fontWeight={600}>
                                {`${CART_PAGE_TEXT.CURRENCY_SYMBOL}${bookingFee}`}
                            </Typography>
                        </StyledSummaryRow>

                        <StyledSummaryRow>
                            <Typography variant="body2" color="text.secondary">
                                {CART_PAGE_TEXT.PAYMENT_METHOD_LABEL}
                            </Typography>
                            <Typography variant="body2" fontWeight={600}>
                                {paymentMethodLabel}
                            </Typography>
                        </StyledSummaryRow>

                        <Divider />

                        <StyledSummaryRow>
                            <Typography variant="subtitle1" fontWeight={700}>
                                {CART_PAGE_TEXT.TOTAL_LABEL}
                            </Typography>
                            <Typography variant="subtitle1" fontWeight={700}>
                                {`${CART_PAGE_TEXT.CURRENCY_SYMBOL}${totalAmount}`}
                            </Typography>
                        </StyledSummaryRow>

                        <StyledSummaryActions>
                            <Button
                                variant="contained"
                                size="large"
                                fullWidth
                                onClick={onPlaceOrder}
                            >
                                {CART_PAGE_TEXT.PLACE_ORDER_LABEL}
                            </Button>

                            {restaurantPath && (
                                <StyledActionLinkButton
                                    component={NavLink}
                                    to={restaurantPath}
                                    variant="outlined"
                                    fullWidth
                                >
                                    {CART_PAGE_TEXT.ADD_MORE_ITEMS}
                                </StyledActionLinkButton>
                            )}
                        </StyledSummaryActions>
                    </StyledSummaryCard>
                </StyledCartContentGrid>
            </StyledCartRoot>

            <StyledMobileCheckoutBar elevation={4}>
                <StyledMobileCheckoutContent>
                    <StyledMobileTotalGroup>
                        <Typography variant="caption" color="text.secondary">
                            {CART_PAGE_TEXT.TOTAL_LABEL}
                        </Typography>
                        <Typography variant="subtitle1" fontWeight={700}>
                            {`${CART_PAGE_TEXT.CURRENCY_SYMBOL}${totalAmount}`}
                        </Typography>
                    </StyledMobileTotalGroup>

                    <Button
                        variant="contained"
                        size="medium"
                        onClick={onPlaceOrder}
                    >
                        {CART_PAGE_TEXT.PLACE_ORDER_LABEL}
                    </Button>
                </StyledMobileCheckoutContent>
            </StyledMobileCheckoutBar>
        </>
    );
};

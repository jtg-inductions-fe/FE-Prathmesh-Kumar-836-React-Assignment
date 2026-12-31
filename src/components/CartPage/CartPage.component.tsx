import { NavLink } from 'react-router';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Button, Typography } from '@mui/material';

import { CART_PAGE_TEXT } from './CartPage.constants';
import {
    StyledBackButton,
    StyledCartContentGrid,
    StyledCartHeader,
    StyledCartHeadingGroup,
    StyledCartList,
    StyledCartRoot,
    StyledMobileCheckoutBar,
    StyledMobileCheckoutContent,
    StyledMobileTotalGroup,
} from './CartPage.styles';
import type { CartPageProps } from './CartPage.types';
import { CartItemCard } from '../CartItemCard';
import { CheckoutSummary } from '../CheckoutSummary';
import { EmptyState } from '../EmptyState';

/**
 * Customer cart page presenting active cart items, checkout summary, mobile checkout bar, and empty-cart state.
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
    isPlacingOrder = false,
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
                        disabled={isPlacingOrder}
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
                            <CartItemCard
                                key={item.menuItemId}
                                name={item.name}
                                imageUrl={item.imageUrl}
                                isVeg={item.isVeg}
                                price={item.price}
                                stock={item.stock}
                                quantity={item.quantity}
                                lineTotal={item.lineTotal}
                                onIncrement={() =>
                                    onIncrementItem(item.menuItemId)
                                }
                                onDecrement={() =>
                                    onDecrementItem(item.menuItemId)
                                }
                                onRemove={() => onRemoveItem(item.menuItemId)}
                            />
                        ))}
                    </StyledCartList>

                    <CheckoutSummary
                        totalItemsCount={totalItemsCount}
                        subtotal={subtotal}
                        bookingFee={bookingFee}
                        totalAmount={totalAmount}
                        paymentMethodLabel={paymentMethodLabel}
                        restaurantPath={restaurantPath}
                        isPlacingOrder={isPlacingOrder}
                        onPlaceOrder={onPlaceOrder}
                    />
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
                        disabled={isPlacingOrder}
                        onClick={onPlaceOrder}
                    >
                        {isPlacingOrder
                            ? CART_PAGE_TEXT.PLACING_ORDER_LABEL
                            : CART_PAGE_TEXT.PLACE_ORDER_LABEL}
                    </Button>
                </StyledMobileCheckoutContent>
            </StyledMobileCheckoutBar>
        </>
    );
};

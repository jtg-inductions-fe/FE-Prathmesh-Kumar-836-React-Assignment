import { NavLink } from 'react-router';

import { Button, Divider, Typography } from '@mui/material';

import { CHECKOUT_SUMMARY_DEFAULTS } from './CheckoutSummary.constants';
import {
    StyledActionLinkButton,
    StyledSummaryActions,
    StyledSummaryCard,
    StyledSummaryLabelGroup,
    StyledSummaryRow,
} from './CheckoutSummary.styles';
import type { CheckoutSummaryProps } from './CheckoutSummary.types';

/**
 * Sticky checkout breakdown card showing item count, subtotal, booking fee, total, and Place Order actions.
 */
export const CheckoutSummary = ({
    totalItemsCount,
    subtotal,
    bookingFee,
    totalAmount,
    paymentMethodLabel,
    restaurantPath,
    isPlacingOrder = false,
    onPlaceOrder,
}: CheckoutSummaryProps) => (
    <StyledSummaryCard variant="outlined">
        <Typography variant="h4" component="h2">
            {CHECKOUT_SUMMARY_DEFAULTS.SUMMARY_TITLE}
        </Typography>

        <Divider />

        <StyledSummaryRow>
            <Typography variant="body2" color="text.secondary">
                {CHECKOUT_SUMMARY_DEFAULTS.ITEMS_IN_CART_LABEL}
            </Typography>
            <Typography variant="body2" fontWeight={600}>
                {CHECKOUT_SUMMARY_DEFAULTS.ITEM_COUNT_LABEL(totalItemsCount)}
            </Typography>
        </StyledSummaryRow>

        <StyledSummaryRow>
            <Typography variant="body2" color="text.secondary">
                {CHECKOUT_SUMMARY_DEFAULTS.SUBTOTAL_LABEL}
            </Typography>
            <Typography variant="body2" fontWeight={600}>
                {`${CHECKOUT_SUMMARY_DEFAULTS.CURRENCY_SYMBOL}${subtotal}`}
            </Typography>
        </StyledSummaryRow>

        <StyledSummaryRow>
            <StyledSummaryLabelGroup>
                <Typography variant="body2" color="text.secondary">
                    {CHECKOUT_SUMMARY_DEFAULTS.BOOKING_FEE_LABEL}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                    {CHECKOUT_SUMMARY_DEFAULTS.BOOKING_FEE_HINT}
                </Typography>
            </StyledSummaryLabelGroup>
            <Typography variant="body2" fontWeight={600}>
                {`${CHECKOUT_SUMMARY_DEFAULTS.CURRENCY_SYMBOL}${bookingFee}`}
            </Typography>
        </StyledSummaryRow>

        <StyledSummaryRow>
            <Typography variant="body2" color="text.secondary">
                {CHECKOUT_SUMMARY_DEFAULTS.PAYMENT_METHOD_LABEL}
            </Typography>
            <Typography variant="body2" fontWeight={600}>
                {paymentMethodLabel}
            </Typography>
        </StyledSummaryRow>

        <Divider />

        <StyledSummaryRow>
            <Typography variant="subtitle1" fontWeight={700}>
                {CHECKOUT_SUMMARY_DEFAULTS.TOTAL_LABEL}
            </Typography>
            <Typography variant="subtitle1" fontWeight={700}>
                {`${CHECKOUT_SUMMARY_DEFAULTS.CURRENCY_SYMBOL}${totalAmount}`}
            </Typography>
        </StyledSummaryRow>

        <StyledSummaryActions>
            <Button
                variant="contained"
                size="large"
                fullWidth
                disabled={isPlacingOrder}
                onClick={onPlaceOrder}
            >
                {isPlacingOrder
                    ? CHECKOUT_SUMMARY_DEFAULTS.PLACING_ORDER_LABEL
                    : CHECKOUT_SUMMARY_DEFAULTS.PLACE_ORDER_LABEL}
            </Button>

            {restaurantPath && (
                <StyledActionLinkButton
                    component={NavLink}
                    to={restaurantPath}
                    variant="outlined"
                    fullWidth
                >
                    {CHECKOUT_SUMMARY_DEFAULTS.ADD_MORE_ITEMS}
                </StyledActionLinkButton>
            )}
        </StyledSummaryActions>
    </StyledSummaryCard>
);

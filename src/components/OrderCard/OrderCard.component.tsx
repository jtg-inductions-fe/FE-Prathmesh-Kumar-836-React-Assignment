import { NavLink } from 'react-router';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Divider, Typography } from '@mui/material';

import { ORDER_STATUS_CHIP_COLOR } from '@slices';

import { ORDER_CARD_TEXT } from './OrderCard.constants';
import {
    StyledDetailSection,
    StyledDetailSplit,
    StyledOrderAccordion,
    StyledOrderDesktopDate,
    StyledOrderDesktopMeta,
    StyledOrderDesktopVendor,
    StyledOrderDetails,
    StyledOrderExtraRow,
    StyledOrderFooterRow,
    StyledOrderItemLabel,
    StyledOrderItemRow,
    StyledOrderItemsList,
    StyledOrderMobileChipSlot,
    StyledOrderMobileMeta,
    StyledOrderMobileTopRow,
    StyledOrderPrimaryInfo,
    StyledOrderSummary,
    StyledOrderSummaryContent,
    StyledOrderTabletDate,
    StyledOrderTitleGroup,
    StyledOrderTotal,
    StyledOwnerDetailStack,
    StyledRestaurantLinkButton,
    StyledStatusChip,
} from './OrderCard.styles';
import type { OrderCardProps } from './OrderCard.types';
import { DietaryEmblem } from '../DietaryEmblem';
import { OrderOwnerActions } from '../OrderOwnerActions';
import { OrderTimeline } from '../OrderTimeline';

/**
 * Expandable order card showing responsive summary headers, line items, and role-specific detail views.
 */
export const OrderCard = ({
    order,
    expanded,
    isOwner,
    isUpdating = false,
    onToggle,
    onUpdateOrderStatus,
}: OrderCardProps) => {
    const statusTone = ORDER_STATUS_CHIP_COLOR[order.status];

    const itemsBreakdown = (
        <StyledDetailSection>
            <Typography variant="subtitle2" fontWeight={700}>
                {ORDER_CARD_TEXT.SUMMARY_ITEMS_TITLE}
            </Typography>

            <StyledOrderItemsList>
                {order.items.map((item) => (
                    <StyledOrderItemRow key={item.menuItemId}>
                        <StyledOrderItemLabel>
                            <DietaryEmblem
                                dietaryType={item.isVeg ? 'veg' : 'non-veg'}
                            />
                            <Typography variant="body2" noWrap>
                                {ORDER_CARD_TEXT.ITEM_QUANTITY_NAME(
                                    item.quantity,
                                    item.name,
                                )}
                            </Typography>
                        </StyledOrderItemLabel>

                        <Typography variant="body2" color="text.secondary">
                            {`— ${item.formattedLineTotal}`}
                        </Typography>
                    </StyledOrderItemRow>
                ))}

                {order.bookingFee > 0 && (
                    <StyledOrderExtraRow>
                        <Typography variant="caption" color="text.secondary">
                            {ORDER_CARD_TEXT.BOOKING_FEE_LABEL}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {order.formattedBookingFee}
                        </Typography>
                    </StyledOrderExtraRow>
                )}

                {order.discountAmount > 0 && (
                    <StyledOrderExtraRow>
                        <Typography variant="caption" color="success.main">
                            {ORDER_CARD_TEXT.DISCOUNT_LABEL(order.couponCode)}
                        </Typography>
                        <Typography variant="caption" color="success.main">
                            {`-${order.formattedDiscount}`}
                        </Typography>
                    </StyledOrderExtraRow>
                )}
            </StyledOrderItemsList>

            <Divider />

            <StyledOrderFooterRow>
                <Typography variant="subtitle2" fontWeight={700}>
                    {ORDER_CARD_TEXT.TOTAL_SUMMARY_LABEL(order.formattedTotal)}
                </Typography>

                <Typography variant="caption" color="text.secondary">
                    {`${ORDER_CARD_TEXT.PAYMENT_LABEL}: ${order.paymentMethod}`}
                </Typography>
            </StyledOrderFooterRow>
        </StyledDetailSection>
    );

    return (
        <StyledOrderAccordion
            elevation={0}
            expanded={expanded}
            onChange={() => onToggle(order.id)}
        >
            <StyledOrderSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`order-panel-${order.id}`}
                id={`order-header-${order.id}`}
            >
                <StyledOrderSummaryContent>
                    <StyledOrderPrimaryInfo>
                        <StyledOrderMobileTopRow>
                            <StyledOrderTitleGroup>
                                <Typography
                                    variant="subtitle1"
                                    fontWeight={700}
                                >
                                    {`${ORDER_CARD_TEXT.ORDER_ID_PREFIX}${order.orderCode}`}
                                </Typography>
                                <StyledOrderDesktopVendor
                                    variant="subtitle1"
                                    fontWeight={600}
                                >
                                    {`• ${order.primaryLabel}`}
                                </StyledOrderDesktopVendor>
                            </StyledOrderTitleGroup>

                            <StyledOrderMobileChipSlot>
                                <StyledStatusChip
                                    label={order.status}
                                    statusTone={statusTone}
                                    size="small"
                                />
                            </StyledOrderMobileChipSlot>
                        </StyledOrderMobileTopRow>

                        <StyledOrderMobileMeta
                            variant="caption"
                            color="text.secondary"
                        >
                            {`${order.primaryLabel} • ${order.formattedShortDate} • ${order.formattedTotal}`}
                        </StyledOrderMobileMeta>

                        <StyledOrderTabletDate
                            variant="caption"
                            color="text.secondary"
                        >
                            {order.formattedDate}
                        </StyledOrderTabletDate>
                    </StyledOrderPrimaryInfo>

                    <StyledOrderDesktopMeta>
                        <StyledOrderDesktopDate
                            variant="body2"
                            color="text.secondary"
                        >
                            {order.formattedDate}
                        </StyledOrderDesktopDate>
                        <StyledOrderTotal variant="subtitle1">
                            {order.formattedTotal}
                        </StyledOrderTotal>
                        <StyledStatusChip
                            label={order.status}
                            statusTone={statusTone}
                            size="small"
                        />
                    </StyledOrderDesktopMeta>
                </StyledOrderSummaryContent>
            </StyledOrderSummary>

            <StyledOrderDetails id={`order-panel-${order.id}`}>
                {isOwner ? (
                    <StyledOwnerDetailStack>
                        <Typography variant="caption" color="text.secondary">
                            {`${order.restaurantName} • ${order.itemsSummary}`}
                        </Typography>
                        {itemsBreakdown}
                        {onUpdateOrderStatus && (
                            <OrderOwnerActions
                                orderId={order.id}
                                status={order.status}
                                isUpdating={isUpdating}
                                onUpdateOrderStatus={onUpdateOrderStatus}
                            />
                        )}
                    </StyledOwnerDetailStack>
                ) : (
                    <StyledDetailSplit>
                        <StyledDetailSection>
                            {itemsBreakdown}

                            <StyledRestaurantLinkButton
                                component={NavLink}
                                to={order.restaurantPath}
                                size="small"
                                variant="text"
                            >
                                {ORDER_CARD_TEXT.VIEW_RESTAURANT_LABEL}
                            </StyledRestaurantLinkButton>
                        </StyledDetailSection>

                        <OrderTimeline status={order.status} />
                    </StyledDetailSplit>
                )}
            </StyledOrderDetails>
        </StyledOrderAccordion>
    );
};

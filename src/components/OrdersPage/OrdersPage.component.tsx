import { NavLink } from 'react-router';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import {
    Alert,
    AlertTitle,
    Button,
    Divider,
    Step,
    StepLabel,
    Typography,
    useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';

import {
    ORDER_STATUS_CHIP_COLOR,
    ORDER_TIMELINE_STAGES,
    type OrderStatus,
} from '@slices';

import { ORDERS_PAGE_TEXT } from './OrdersPage.constants';
import {
    StyledActionHintGroup,
    StyledDetailSection,
    StyledDetailSplit,
    StyledOrderAccordion,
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
    StyledOrdersHeader,
    StyledOrdersList,
    StyledOrdersRoot,
    StyledOrderStepper,
    StyledOrderSummary,
    StyledOrderSummaryContent,
    StyledOrderTitleGroup,
    StyledOrderTotal,
    StyledOwnerActionsRow,
    StyledOwnerDetailStack,
    StyledRestaurantLinkButton,
    StyledStatusChip,
} from './OrdersPage.styles';
import type { OrdersListItem, OrdersPageProps } from './OrdersPage.types';
import { DietaryEmblem } from '../DietaryEmblem';
import { EmptyState } from '../EmptyState';

/**
 * Shared Orders Portal view rendering a unified, expandable list of orders with customer timeline tracking.
 */
export const OrdersPage = ({
    orders,
    expandedOrderId,
    isOwner,
    onToggleOrder,
    onUpdateOrderStatus,
    onBrowseRestaurants,
}: OrdersPageProps) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const renderOwnerActions = (orderId: string, status: OrderStatus) => {
        if (!onUpdateOrderStatus) {
            return null;
        }

        if (status === 'Pending') {
            return (
                <StyledOwnerActionsRow>
                    <Button
                        variant="contained"
                        color="success"
                        onClick={() => onUpdateOrderStatus(orderId, 'Accepted')}
                    >
                        {ORDERS_PAGE_TEXT.OWNER_ACTIONS.ACCEPT}
                    </Button>
                    <Button
                        variant="outlined"
                        color="error"
                        onClick={() => onUpdateOrderStatus(orderId, 'Rejected')}
                    >
                        {ORDERS_PAGE_TEXT.OWNER_ACTIONS.REJECT}
                    </Button>
                    <StyledActionHintGroup>
                        <Button variant="outlined" disabled>
                            {
                                ORDERS_PAGE_TEXT.OWNER_ACTIONS
                                    .MARK_OUT_FOR_DELIVERY
                            }
                        </Button>
                        <Typography variant="caption" color="text.secondary">
                            {
                                ORDERS_PAGE_TEXT.OWNER_ACTIONS
                                    .AVAILABLE_AFTER_ACCEPTING
                            }
                        </Typography>
                    </StyledActionHintGroup>
                </StyledOwnerActionsRow>
            );
        }

        if (status === 'Accepted') {
            return (
                <StyledOwnerActionsRow>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={() =>
                            onUpdateOrderStatus(orderId, 'Preparing')
                        }
                    >
                        {ORDERS_PAGE_TEXT.OWNER_ACTIONS.START_PREPARING}
                    </Button>
                    <StyledActionHintGroup>
                        <Button variant="outlined" disabled>
                            {
                                ORDERS_PAGE_TEXT.OWNER_ACTIONS
                                    .MARK_OUT_FOR_DELIVERY
                            }
                        </Button>
                        <Typography variant="caption" color="text.secondary">
                            {
                                ORDERS_PAGE_TEXT.OWNER_ACTIONS
                                    .AVAILABLE_WHILE_PREPARING
                            }
                        </Typography>
                    </StyledActionHintGroup>
                </StyledOwnerActionsRow>
            );
        }

        if (status === 'Preparing') {
            return (
                <StyledOwnerActionsRow>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={() =>
                            onUpdateOrderStatus(orderId, 'Out for Delivery')
                        }
                    >
                        {ORDERS_PAGE_TEXT.OWNER_ACTIONS.MARK_OUT_FOR_DELIVERY}
                    </Button>
                </StyledOwnerActionsRow>
            );
        }

        if (status === 'Out for Delivery') {
            return (
                <StyledOwnerActionsRow>
                    <Button
                        variant="contained"
                        color="success"
                        onClick={() =>
                            onUpdateOrderStatus(orderId, 'Delivered')
                        }
                    >
                        {ORDERS_PAGE_TEXT.OWNER_ACTIONS.MARK_DELIVERED}
                    </Button>
                </StyledOwnerActionsRow>
            );
        }

        return (
            <Typography variant="caption" color="text.secondary">
                {status === 'Delivered'
                    ? ORDERS_PAGE_TEXT.OWNER_ACTIONS.COMPLETED_NOTE
                    : ORDERS_PAGE_TEXT.OWNER_ACTIONS.REJECTED_NOTE}
            </Typography>
        );
    };

    const renderOwnerDetails = (order: OrdersListItem) => (
        <StyledOwnerDetailStack>
            <Typography variant="body2" color="text.secondary">
                {`${order.itemsSummary} • ${order.paymentMethod} • ${ORDERS_PAGE_TEXT.TOTAL_SUMMARY_LABEL(order.formattedTotal)}`}
            </Typography>
            {renderOwnerActions(order.id, order.status)}
        </StyledOwnerDetailStack>
    );

    return (
        <StyledOrdersRoot>
            <StyledOrdersHeader>
                <Typography variant="h2" component="h1">
                    {ORDERS_PAGE_TEXT.TITLE}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {ORDERS_PAGE_TEXT.SUBTITLE}
                </Typography>
            </StyledOrdersHeader>

            {orders.length === 0 ? (
                <EmptyState
                    title={
                        isOwner
                            ? ORDERS_PAGE_TEXT.EMPTY_OWNER_TITLE
                            : ORDERS_PAGE_TEXT.EMPTY_CUSTOMER_TITLE
                    }
                    description={
                        isOwner
                            ? ORDERS_PAGE_TEXT.EMPTY_OWNER_DESCRIPTION
                            : ORDERS_PAGE_TEXT.EMPTY_CUSTOMER_DESCRIPTION
                    }
                    icon={<ReceiptLongOutlinedIcon fontSize="medium" />}
                    actionLabel={
                        !isOwner
                            ? ORDERS_PAGE_TEXT.BROWSE_RESTAURANTS_LABEL
                            : undefined
                    }
                    handleAction={!isOwner ? onBrowseRestaurants : undefined}
                />
            ) : (
                <StyledOrdersList>
                    {orders.map((order) => {
                        const isExpanded = expandedOrderId === order.id;
                        const statusTone =
                            ORDER_STATUS_CHIP_COLOR[order.status];

                        return (
                            <StyledOrderAccordion
                                key={order.id}
                                elevation={0}
                                expanded={isExpanded}
                                onChange={() => onToggleOrder(order.id)}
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
                                                        {`${ORDERS_PAGE_TEXT.ORDER_ID_PREFIX}${order.orderCode}`}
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
                                        </StyledOrderPrimaryInfo>

                                        <StyledOrderDesktopMeta>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                {order.formattedDate}
                                            </Typography>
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

                                <StyledOrderDetails
                                    id={`order-panel-${order.id}`}
                                >
                                    {isOwner ? (
                                        renderOwnerDetails(order)
                                    ) : (
                                        <StyledDetailSplit>
                                            <StyledDetailSection>
                                                <Typography
                                                    variant="subtitle2"
                                                    fontWeight={700}
                                                >
                                                    {
                                                        ORDERS_PAGE_TEXT.SUMMARY_ITEMS_TITLE
                                                    }
                                                </Typography>

                                                <StyledOrderItemsList>
                                                    {order.items.map((item) => (
                                                        <StyledOrderItemRow
                                                            key={
                                                                item.menuItemId
                                                            }
                                                        >
                                                            <StyledOrderItemLabel>
                                                                <DietaryEmblem
                                                                    dietaryType={
                                                                        item.isVeg
                                                                            ? 'veg'
                                                                            : 'non-veg'
                                                                    }
                                                                />
                                                                <Typography
                                                                    variant="body2"
                                                                    noWrap
                                                                >
                                                                    {ORDERS_PAGE_TEXT.ITEM_QUANTITY_NAME(
                                                                        item.quantity,
                                                                        item.name,
                                                                    )}
                                                                </Typography>
                                                            </StyledOrderItemLabel>

                                                            <Typography
                                                                variant="body2"
                                                                color="text.secondary"
                                                            >
                                                                {`— ${item.formattedLineTotal}`}
                                                            </Typography>
                                                        </StyledOrderItemRow>
                                                    ))}

                                                    {order.bookingFee > 0 && (
                                                        <StyledOrderExtraRow>
                                                            <Typography
                                                                variant="caption"
                                                                color="text.secondary"
                                                            >
                                                                {
                                                                    ORDERS_PAGE_TEXT.BOOKING_FEE_LABEL
                                                                }
                                                            </Typography>
                                                            <Typography
                                                                variant="caption"
                                                                color="text.secondary"
                                                            >
                                                                {
                                                                    order.formattedBookingFee
                                                                }
                                                            </Typography>
                                                        </StyledOrderExtraRow>
                                                    )}

                                                    {order.discountAmount >
                                                        0 && (
                                                        <StyledOrderExtraRow>
                                                            <Typography
                                                                variant="caption"
                                                                color="success.main"
                                                            >
                                                                {ORDERS_PAGE_TEXT.DISCOUNT_LABEL(
                                                                    order.couponCode,
                                                                )}
                                                            </Typography>
                                                            <Typography
                                                                variant="caption"
                                                                color="success.main"
                                                            >
                                                                {`-${order.formattedDiscount}`}
                                                            </Typography>
                                                        </StyledOrderExtraRow>
                                                    )}
                                                </StyledOrderItemsList>

                                                <Divider />

                                                <StyledOrderFooterRow>
                                                    <Typography
                                                        variant="subtitle2"
                                                        fontWeight={700}
                                                    >
                                                        {ORDERS_PAGE_TEXT.TOTAL_SUMMARY_LABEL(
                                                            order.formattedTotal,
                                                        )}
                                                    </Typography>

                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        {`${ORDERS_PAGE_TEXT.PAYMENT_LABEL}: ${order.paymentMethod}`}
                                                    </Typography>
                                                </StyledOrderFooterRow>

                                                <StyledRestaurantLinkButton
                                                    component={NavLink}
                                                    to={order.restaurantPath}
                                                    size="small"
                                                    variant="text"
                                                >
                                                    {
                                                        ORDERS_PAGE_TEXT.VIEW_RESTAURANT_LABEL
                                                    }
                                                </StyledRestaurantLinkButton>
                                            </StyledDetailSection>

                                            <StyledDetailSection>
                                                <Typography
                                                    variant="subtitle2"
                                                    fontWeight={700}
                                                >
                                                    {
                                                        ORDERS_PAGE_TEXT.ORDER_PROGRESS_TITLE
                                                    }
                                                </Typography>

                                                {order.status === 'Rejected' ? (
                                                    <Alert
                                                        severity="error"
                                                        variant="outlined"
                                                    >
                                                        <AlertTitle>
                                                            {
                                                                ORDERS_PAGE_TEXT.REJECTED_TITLE
                                                            }
                                                        </AlertTitle>
                                                        {
                                                            ORDERS_PAGE_TEXT.REJECTED_DESCRIPTION
                                                        }
                                                    </Alert>
                                                ) : (
                                                    <StyledOrderStepper
                                                        activeStep={
                                                            order.status ===
                                                            'Delivered'
                                                                ? ORDER_TIMELINE_STAGES.length
                                                                : ORDER_TIMELINE_STAGES.indexOf(
                                                                      order.status,
                                                                  )
                                                        }
                                                        orientation={
                                                            isMobile
                                                                ? 'vertical'
                                                                : 'horizontal'
                                                        }
                                                        alternativeLabel={
                                                            !isMobile
                                                        }
                                                    >
                                                        {ORDER_TIMELINE_STAGES.map(
                                                            (stage) => (
                                                                <Step
                                                                    key={stage}
                                                                >
                                                                    <StepLabel>
                                                                        {stage}
                                                                    </StepLabel>
                                                                </Step>
                                                            ),
                                                        )}
                                                    </StyledOrderStepper>
                                                )}
                                            </StyledDetailSection>
                                        </StyledDetailSplit>
                                    )}
                                </StyledOrderDetails>
                            </StyledOrderAccordion>
                        );
                    })}
                </StyledOrdersList>
            )}
        </StyledOrdersRoot>
    );
};

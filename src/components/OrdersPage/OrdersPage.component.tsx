import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import { Chip, Typography } from '@mui/material';

import { ORDER_STATUS_CHIP_COLOR } from '@slices';

import { ORDERS_PAGE_TEXT } from './OrdersPage.constants';
import {
    StyledOrderAccordion,
    StyledOrderDetails,
    StyledOrderMetaGroup,
    StyledOrderPrimaryInfo,
    StyledOrdersHeader,
    StyledOrdersList,
    StyledOrdersRoot,
    StyledOrderSummary,
    StyledOrderSummaryContent,
    StyledOrderTitleRow,
    StyledOrderTotal,
    StyledSummaryDetailRow,
    StyledSummaryDetailStack,
} from './OrdersPage.styles';
import type { OrdersPageProps } from './OrdersPage.types';
import { EmptyState } from '../EmptyState';

/**
 * Shared Orders Portal view rendering a unified, expandable list of orders with ID, total, date, and status.
 */
export const OrdersPage = ({
    orders,
    expandedOrderId,
    isOwner,
    onToggleOrder,
    onBrowseRestaurants,
}: OrdersPageProps) => {
    const pageTitle = isOwner
        ? ORDERS_PAGE_TEXT.TITLE_OWNER
        : ORDERS_PAGE_TEXT.TITLE_CUSTOMER;
    const pageSubtitle = isOwner
        ? ORDERS_PAGE_TEXT.SUBTITLE_OWNER
        : ORDERS_PAGE_TEXT.SUBTITLE_CUSTOMER;

    return (
        <StyledOrdersRoot>
            <StyledOrdersHeader>
                <Typography variant="h2" component="h1">
                    {pageTitle}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {pageSubtitle}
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
                                            <StyledOrderTitleRow>
                                                <Typography
                                                    variant="subtitle1"
                                                    fontWeight={700}
                                                >
                                                    {`${ORDERS_PAGE_TEXT.ORDER_ID_PREFIX}${order.orderCode}`}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {order.primaryLabel}
                                                </Typography>
                                            </StyledOrderTitleRow>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >
                                                {`${order.formattedDate} · ${order.secondaryLabel}`}
                                            </Typography>
                                        </StyledOrderPrimaryInfo>

                                        <StyledOrderMetaGroup>
                                            <StyledOrderTotal variant="subtitle1">
                                                {`${ORDERS_PAGE_TEXT.CURRENCY_SYMBOL}${order.totalAmount}`}
                                            </StyledOrderTotal>
                                            <Chip
                                                label={order.status}
                                                color={
                                                    ORDER_STATUS_CHIP_COLOR[
                                                        order.status
                                                    ]
                                                }
                                                size="small"
                                            />
                                        </StyledOrderMetaGroup>
                                    </StyledOrderSummaryContent>
                                </StyledOrderSummary>

                                <StyledOrderDetails
                                    id={`order-panel-${order.id}`}
                                >
                                    <StyledSummaryDetailStack>
                                        <StyledSummaryDetailRow>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                {`${ORDERS_PAGE_TEXT.SUMMARY_ITEMS_LABEL} (${ORDERS_PAGE_TEXT.ITEMS_COUNT_LABEL(order.itemsCount)})`}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                fontWeight={500}
                                            >
                                                {order.itemsSummary}
                                            </Typography>
                                        </StyledSummaryDetailRow>

                                        <StyledSummaryDetailRow>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                {
                                                    ORDERS_PAGE_TEXT.SUMMARY_PAYMENT_LABEL
                                                }
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                fontWeight={500}
                                            >
                                                {order.paymentMethod}
                                            </Typography>
                                        </StyledSummaryDetailRow>

                                        <StyledSummaryDetailRow>
                                            <Typography
                                                variant="subtitle2"
                                                fontWeight={700}
                                            >
                                                {
                                                    ORDERS_PAGE_TEXT.SUMMARY_TOTAL_LABEL
                                                }
                                            </Typography>
                                            <Typography
                                                variant="subtitle2"
                                                fontWeight={700}
                                            >
                                                {`${ORDERS_PAGE_TEXT.CURRENCY_SYMBOL}${order.totalAmount}`}
                                            </Typography>
                                        </StyledSummaryDetailRow>
                                    </StyledSummaryDetailStack>
                                </StyledOrderDetails>
                            </StyledOrderAccordion>
                        );
                    })}
                </StyledOrdersList>
            )}
        </StyledOrdersRoot>
    );
};

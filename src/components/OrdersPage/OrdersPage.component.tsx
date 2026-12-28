import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import { Typography } from '@mui/material';

import { ORDERS_PAGE_TEXT } from './OrdersPage.constants';
import {
    StyledOrdersHeader,
    StyledOrdersList,
    StyledOrdersRoot,
} from './OrdersPage.styles';
import type { OrdersPageProps } from './OrdersPage.types';
import { EmptyState } from '../EmptyState';
import { LoadingState } from '../LoadingState';
import { OrderCard } from '../OrderCard';

/**
 * Shared Orders Portal view rendering a unified, expandable list of orders with customer timeline tracking.
 */
export const OrdersPage = ({
    orders,
    expandedOrderId,
    isOwner,
    isLoading = false,
    updatingOrderId = null,
    onToggleOrder,
    onUpdateOrderStatus,
    onBrowseRestaurants,
}: OrdersPageProps) => (
    <StyledOrdersRoot>
        <StyledOrdersHeader>
            <Typography variant="h2" component="h1">
                {ORDERS_PAGE_TEXT.TITLE}
            </Typography>
            <Typography variant="body2" color="text.secondary">
                {ORDERS_PAGE_TEXT.SUBTITLE}
            </Typography>
        </StyledOrdersHeader>

        {isLoading ? (
            <LoadingState message={ORDERS_PAGE_TEXT.LOADING_MESSAGE} />
        ) : orders.length === 0 ? (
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
                {orders.map((order) => (
                    <OrderCard
                        key={order.id}
                        order={order}
                        expanded={expandedOrderId === order.id}
                        isOwner={isOwner}
                        isUpdating={updatingOrderId === order.id}
                        onToggle={onToggleOrder}
                        onUpdateOrderStatus={onUpdateOrderStatus}
                    />
                ))}
            </StyledOrdersList>
        )}
    </StyledOrdersRoot>
);

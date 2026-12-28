import { OrdersPage } from '@components';
import { useOrdersPage } from '@hooks';

import { ORDERS_CONTAINER_MESSAGES } from './OrdersPage.constants';

/**
 * Smart container for the unified Orders Portal wiring useOrdersPage state and actions to OrdersPage.
 */
export const OrdersPageContainer = () => {
    const ordersPage = useOrdersPage({
        messages: ORDERS_CONTAINER_MESSAGES,
    });

    return (
        <OrdersPage
            orders={ordersPage.orders}
            expandedOrderId={ordersPage.expandedOrderId}
            isOwner={ordersPage.isOwner}
            isLoading={ordersPage.isLoading}
            updatingOrderId={ordersPage.updatingOrderId}
            onToggleOrder={ordersPage.handleToggleOrder}
            onUpdateOrderStatus={
                ordersPage.isOwner
                    ? ordersPage.handleUpdateOrderStatus
                    : undefined
            }
            onBrowseRestaurants={
                !ordersPage.isOwner
                    ? ordersPage.handleBrowseRestaurants
                    : undefined
            }
        />
    );
};

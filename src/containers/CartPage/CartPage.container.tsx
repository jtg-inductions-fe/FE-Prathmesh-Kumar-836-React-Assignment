import { CartPage } from '@components';
import { ROUTES } from '@constants';
import { useCartPage } from '@hooks';

import { CART_CONTAINER_MESSAGES } from './CartPage.constants';

/**
 * Smart container for the customer Cart page wiring useCartPage state and actions to CartPage.
 */
export const CartPageContainer = () => {
    const cartPage = useCartPage({
        paymentMethod: CART_CONTAINER_MESSAGES.PAYMENT_METHOD,
        messages: CART_CONTAINER_MESSAGES,
    });

    return (
        <CartPage
            restaurantName={cartPage.restaurantName}
            restaurantPath={cartPage.restaurantPath}
            items={cartPage.items}
            totalItemsCount={cartPage.totalItemsCount}
            subtotal={cartPage.subtotal}
            bookingFee={cartPage.bookingFee}
            totalAmount={cartPage.totalAmount}
            paymentMethodLabel={CART_CONTAINER_MESSAGES.PAYMENT_METHOD}
            backPath={ROUTES.RESTAURANTS}
            isPlacingOrder={cartPage.isPlacingOrder}
            onIncrementItem={cartPage.handleIncrementItem}
            onDecrementItem={cartPage.handleDecrementItem}
            onRemoveItem={cartPage.handleRemoveItem}
            onClearCart={cartPage.handleClearCart}
            onPlaceOrder={cartPage.handlePlaceOrder}
            onBrowseRestaurants={cartPage.handleBrowseRestaurants}
        />
    );
};

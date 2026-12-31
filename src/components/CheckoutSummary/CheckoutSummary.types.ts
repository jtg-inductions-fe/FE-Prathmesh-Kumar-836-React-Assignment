export type CheckoutSummaryProps = {
    totalItemsCount: number;
    subtotal: number;
    bookingFee: number;
    totalAmount: number;
    paymentMethodLabel: string;
    restaurantPath: string | null;
    isPlacingOrder?: boolean;
    onPlaceOrder: () => void;
};

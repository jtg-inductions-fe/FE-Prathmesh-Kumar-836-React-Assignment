export type OrderStatus =
    | 'Pending'
    | 'Accepted'
    | 'Preparing'
    | 'Out for Delivery'
    | 'Delivered'
    | 'Rejected';

export type OrderItem = {
    menuItemId: string;
    name: string;
    price: number;
    quantity: number;
    isVeg: boolean;
};

export type Order = {
    id: string;
    customerId: string;
    customerName: string;
    restaurantId: string;
    restaurantName: string;
    items: OrderItem[];
    couponCode: string | null;
    discountAmount: number;
    subtotal: number;
    bookingFee: number;
    totalAmount: number;
    status: OrderStatus;
    paymentMethod: string;
    createdAt: string;
    updatedAt: string;
};

export type OrdersSliceState = {
    orders: Order[];
};

export type UpdateOrderStatusPayload = {
    orderId: string;
    status: OrderStatus;
};

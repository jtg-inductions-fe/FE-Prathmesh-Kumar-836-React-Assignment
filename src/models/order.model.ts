export type OrderStatus =
    | 'Pending'
    | 'Accepted'
    | 'Preparing'
    | 'Out for Delivery'
    | 'Delivered'
    | 'Rejected';

export interface OrderItem {
    menuItemId: string;
    name: string;
    price: number;
    quantity: number;
    isVeg: boolean;
}

export interface Order {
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
}

export interface OrdersSliceState {
    orders: Order[];
}

export interface UpdateOrderStatusPayload {
    orderId: string;
    status: OrderStatus;
    updatedAt: string;
}

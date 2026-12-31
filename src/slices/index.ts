import { authReducer } from './auth';
import { cartReducer } from './cart';
import { couponsReducer } from './coupons';
import { ordersReducer } from './orders';
import { restaurantsReducer } from './restaurants';
import { uiReducer } from './ui';

export type {
    AuthSliceState,
    AuthUser,
    LoginFormValues,
    SignupFormValues,
    User,
    UserRole,
} from './auth';
export {
    findUserByEmail,
    hashUserPassword,
    loginSchema,
    loginSuccess,
    logout,
    normalizeEmail,
    signupSchema,
    signupSuccess,
    toAuthUser,
    verifyUserPassword,
} from './auth';
export type { AddToCartPayload, CartItem, CartState } from './cart';
export {
    addToCart,
    calculateBookingFee,
    calculateCartSubtotal,
    clearCart,
    decrementCartItem,
    getCartItemCount,
    removeFromCart,
} from './cart';
export type { Coupon, CouponsSliceState } from './coupons';
export type {
    Order,
    OrderItem,
    OrdersSliceState,
    OrderStatus,
    OrderStatusTone,
    UpdateOrderStatusPayload,
} from './orders';
export {
    canTransitionOrderStatus,
    createOrder,
    isTerminalOrderStatus,
    ORDER_STATUS_CHIP_COLOR,
    ORDER_STATUS_TRANSITIONS,
    ORDER_TIMELINE_STAGES,
    updateOrderStatus,
} from './orders';
export type {
    DailyStoreHours,
    DayOfWeek,
    DietaryType,
    MenuCategory,
    MenuItem,
    MenuItemFormValues,
    Restaurant,
    RestaurantFormValues,
    RestaurantsSliceState,
    StoreHoursFormValues,
} from './restaurants';
export {
    addMenuItem,
    addRestaurant,
    DAYS_OF_WEEK,
    DEFAULT_STORE_HOURS,
    deleteMenuItem,
    deleteRestaurant,
    MENU_CATEGORIES,
    menuItemFormSchema,
    parseCuisinesInput,
    restaurantFormSchema,
    storeHoursFormSchema,
    updateMenuItem,
    updateMenuItemStock,
    updateRestaurant,
    updateRestaurantStoreHours,
} from './restaurants';
export type {
    NotificationSeverity,
    ShowNotificationPayload,
    UiNotificationState,
    UiSliceState,
} from './ui';
export { hideNotification, showNotification } from './ui';

export const sliceReducers = {
    auth: authReducer,
    restaurants: restaurantsReducer,
    cart: cartReducer,
    orders: ordersReducer,
    coupons: couponsReducer,
    ui: uiReducer,
};

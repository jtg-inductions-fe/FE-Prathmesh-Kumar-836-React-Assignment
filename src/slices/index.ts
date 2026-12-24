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
export type { CartItem, CartState } from './cart';
export type { Coupon, CouponsSliceState } from './coupons';
export type { Order, OrderItem, OrdersSliceState, OrderStatus } from './orders';
export type {
    DailyStoreHours,
    DayOfWeek,
    DietaryType,
    MenuCategory,
    MenuItem,
    Restaurant,
    RestaurantsSliceState,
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
    restaurant: restaurantsReducer,
    cart: cartReducer,
    order: ordersReducer,
    coupons: couponsReducer,
    ui: uiReducer,
};

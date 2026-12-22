import type { DayOfWeek, MenuCategory } from '@slices';

export const MENU_CATEGORIES: readonly MenuCategory[] = [
    'Starters',
    'Main Course',
    'Beverages',
    'Desserts',
];

export const PREFERRED_DEFAULT_CATEGORY: MenuCategory = 'Main Course';

export const CART_TOAST_DEBOUNCE_MS = 400;

export const CART_ADD_NOTIFICATION_GROUP_PREFIX = 'cart-add:';

export const WEEKDAY_NAMES: readonly DayOfWeek[] = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
];

export const DETAILS_TEXT = {
    HOURS_OPEN: (open: string, close: string) => `Open: ${open} - ${close}`,
    HOURS_CLOSED_TODAY: 'Closed today',
    RESTAURANT_CLOSED: 'Currently closed',
    DEFAULT_OTHER_RESTAURANT: 'another restaurant',
    EDIT_STORE_HOURS_LABEL: 'Edit Store Hours',
    ADD_MENU_ITEM_LABEL: 'Add Menu Item',
    EDIT_ITEM_ARIA: (name: string) => `Edit ${name}`,
    DELETE_ITEM_ARIA: (name: string) => `Delete ${name}`,
    DELETE_DIALOG: {
        TITLE: 'Delete menu item?',
        MESSAGE: (name: string) =>
            `Are you sure you want to remove "${name}" from the menu? This action cannot be undone.`,
        CONFIRM_LABEL: 'Delete',
        CANCEL_LABEL: 'Cancel',
    },
    CART_SWITCH_DIALOG: {
        TITLE: 'Replace cart items?',
        MESSAGE: (currentRestaurant: string, nextRestaurant: string) =>
            `Your cart has items from ${currentRestaurant}. Clear your cart and start a new order from ${nextRestaurant}?`,
        CONFIRM_LABEL: 'Start New Cart',
        CANCEL_LABEL: 'Keep Existing',
    },
    NOTIFICATIONS: {
        ADDED_TO_CART: (name: string, quantity = 1) =>
            quantity > 1
                ? `Added "${name}" x${quantity} to cart.`
                : `Added "${name}" to cart.`,
        MAX_STOCK_REACHED: (name: string, stock: number) =>
            `Only ${stock} unit${stock === 1 ? '' : 's'} of "${name}" available in stock.`,
        OUT_OF_STOCK: (name: string) => `"${name}" is currently out of stock.`,
        MENU_ITEM_CREATED: (name: string) => `Added "${name}" to the menu.`,
        MENU_ITEM_UPDATED: (name: string) => `Updated "${name}".`,
        MENU_ITEM_DELETED: (name: string) => `Removed "${name}" from the menu.`,
        MENU_ITEM_MARKED_OUT_OF_STOCK: (name: string) =>
            `"${name}" marked Out of Stock.`,
        MENU_ITEM_RESTOCKED: (name: string, stock: number) =>
            `Updated "${name}" stock to ${stock}.`,
        STORE_HOURS_UPDATED: (name: string) =>
            `Updated store hours for ${name}.`,
    },
} as const;

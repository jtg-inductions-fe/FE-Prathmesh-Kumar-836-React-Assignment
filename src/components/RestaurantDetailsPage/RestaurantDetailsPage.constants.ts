export const RESTAURANT_DETAILS_DEFAULTS = {
    BACK_TO_RESTAURANTS: 'Back to Restaurants',
    MENU_TABS_ARIA: 'Menu categories',
    NOT_FOUND_TITLE: 'Restaurant not found',
    NOT_FOUND_DESCRIPTION:
        'This restaurant may have been removed or is unavailable.',
    EMPTY_CATEGORY_TITLE: 'No items in this category',
    EMPTY_CATEGORY_DESCRIPTION:
        'Try switching to another menu category to explore available dishes.',
    VIEW_CART_LABEL: (count: number) =>
        `View Cart (${count} ${count === 1 ? 'item' : 'items'})`,
} as const;

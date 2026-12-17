export const RESTAURANT_CARD_DEFAULTS = {
    OPEN_LABEL: 'Open Now',
    CLOSED_LABEL: 'Closed',
    EDIT_ARIA: (name: string) => `Edit ${name}`,
    DELETE_ARIA: (name: string) => `Delete ${name}`,
    DIETARY_ARIA: {
        veg: 'Vegetarian',
        'non-veg': 'Non-vegetarian',
        both: 'Vegetarian and non-vegetarian',
    },
} as const;

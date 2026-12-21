export const MENU_ITEM_FORM_DEFAULTS = {
    CREATE_TITLE: 'Add Menu Item',
    EDIT_TITLE: 'Edit Menu Item',
    CREATE_SUBMIT_LABEL: 'Add Item',
    EDIT_SUBMIT_LABEL: 'Save Changes',
    CANCEL_LABEL: 'Cancel',
    FIELDS: {
        NAME_LABEL: 'Dish Name',
        NAME_PLACEHOLDER: 'e.g. Paneer Tikka Masala',
        DESCRIPTION_LABEL: 'Description',
        DESCRIPTION_PLACEHOLDER:
            'e.g. Rich spiced tomato gravy with char-grilled cottage cheese.',
        CATEGORY_LABEL: 'Category',
        PRICE_LABEL: 'Price (INR)',
        PRICE_PLACEHOLDER: 'e.g. 320',
        STOCK_LABEL: 'Stock Quantity',
        STOCK_PLACEHOLDER: 'e.g. 12',
        IMAGE_URL_LABEL: 'Dish Image URL',
        IMAGE_URL_PLACEHOLDER: 'https://images.unsplash.com/...',
        IS_VEG_LABEL: 'Vegetarian Dish',
    },
} as const;

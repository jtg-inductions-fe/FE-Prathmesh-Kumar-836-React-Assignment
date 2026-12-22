import { z } from 'zod';

import { createRequiredStringSchema } from '@utils';

import {
    DAYS_OF_WEEK,
    DIETARY_TYPES,
    MENU_CATEGORIES,
    MENU_ITEM_VALIDATION_MESSAGES,
    RESTAURANT,
    RESTAURANT_VALIDATION_MESSAGES,
    STORE_HOURS_VALIDATION_MESSAGES,
} from './restaurants.constants';

export const parseCuisinesInput = (value: string): string[] =>
    value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);

const isValidHttpUrl = (value: string): boolean => {
    try {
        const parsed = new URL(value);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
        return false;
    }
};

export const restaurantFormSchema = z.object({
    name: createRequiredStringSchema(
        RESTAURANT_VALIDATION_MESSAGES.NAME.REQ,
        {
            value: RESTAURANT.NAME.MIN_LEN,
            message: RESTAURANT_VALIDATION_MESSAGES.NAME.MIN,
        },
        {
            value: RESTAURANT.NAME.MAX_LEN,
            message: RESTAURANT_VALIDATION_MESSAGES.NAME.MAX,
        },
    ),
    cuisines: z
        .string()
        .trim()
        .refine(
            (value) => parseCuisinesInput(value).length > 0,
            RESTAURANT_VALIDATION_MESSAGES.CUISINE.REQ,
        )
        .refine(
            (value) =>
                parseCuisinesInput(value).every(
                    (cuisine) => cuisine.length <= RESTAURANT.CUISINE.MAX_LEN,
                ),
            RESTAURANT_VALIDATION_MESSAGES.CUISINE.MAX,
        ),
    address: createRequiredStringSchema(
        RESTAURANT_VALIDATION_MESSAGES.ADDRESS.REQ,
        {
            value: RESTAURANT.ADDRESS.MIN_LEN,
            message: RESTAURANT_VALIDATION_MESSAGES.ADDRESS.MIN,
        },
        {
            value: RESTAURANT.ADDRESS.MAX_LEN,
            message: RESTAURANT_VALIDATION_MESSAGES.ADDRESS.MAX,
        },
    ),
    deliveryTimeLabel: createRequiredStringSchema(
        RESTAURANT_VALIDATION_MESSAGES.DELIVERY_TIME.REQ,
        undefined,
        {
            value: RESTAURANT.DELIVERY_TIME.MAX_LEN,
            message: RESTAURANT_VALIDATION_MESSAGES.DELIVERY_TIME.MAX,
        },
    ),
    dietaryType: z.enum(DIETARY_TYPES),
    imageUrl: z
        .string()
        .trim()
        .min(1, RESTAURANT_VALIDATION_MESSAGES.IMG_URL.REQ)
        .refine(isValidHttpUrl, RESTAURANT_VALIDATION_MESSAGES.IMG_URL.INVALID),
    isOpen: z.boolean(),
});

export type RestaurantFormValues = z.infer<typeof restaurantFormSchema>;

export const menuItemFormSchema = z.object({
    name: createRequiredStringSchema(
        MENU_ITEM_VALIDATION_MESSAGES.NAME.REQ,
        {
            value: RESTAURANT.NAME.MIN_LEN,
            message: MENU_ITEM_VALIDATION_MESSAGES.NAME.MIN,
        },
        {
            value: RESTAURANT.NAME.MAX_LEN,
            message: MENU_ITEM_VALIDATION_MESSAGES.NAME.MAX,
        },
    ),
    description: createRequiredStringSchema(
        MENU_ITEM_VALIDATION_MESSAGES.DESC.REQ,
        {
            value: RESTAURANT.MENU.ITEM_DESC.MIN_LEN,
            message: MENU_ITEM_VALIDATION_MESSAGES.DESC.MIN,
        },
        {
            value: RESTAURANT.MENU.ITEM_DESC.MAX_LEN,
            message: MENU_ITEM_VALIDATION_MESSAGES.DESC.MAX,
        },
    ),
    category: z.enum(MENU_CATEGORIES),
    price: z
        .string()
        .trim()
        .min(1, MENU_ITEM_VALIDATION_MESSAGES.PRICE.REQ)
        .refine((value) => {
            const parsed = Number(value);
            return (
                Number.isFinite(parsed) &&
                parsed > 0 &&
                parsed <= RESTAURANT.MENU.ITEM_PRICE.MAX_LEN
            );
        }, MENU_ITEM_VALIDATION_MESSAGES.PRICE.INVALID),
    stock: z
        .string()
        .trim()
        .min(1, MENU_ITEM_VALIDATION_MESSAGES.STOCK.REQ)
        .refine((value) => {
            const parsed = Number(value);
            return (
                Number.isInteger(parsed) &&
                parsed >= 0 &&
                parsed <= RESTAURANT.MENU.ITEM_STOCK.MAX_LEN
            );
        }, MENU_ITEM_VALIDATION_MESSAGES.STOCK.INVALID),
    isVeg: z.boolean(),
    imageUrl: z
        .string()
        .trim()
        .min(1, MENU_ITEM_VALIDATION_MESSAGES.IMG_URL.REQ)
        .refine(isValidHttpUrl, MENU_ITEM_VALIDATION_MESSAGES.IMG_URL.INVALID),
});

export type MenuItemFormValues = z.infer<typeof menuItemFormSchema>;

const TIME_24H_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

const dailyStoreHoursSchema = z
    .object({
        day: z.enum(DAYS_OF_WEEK),
        openTime: z.string(),
        closeTime: z.string(),
        isClosed: z.boolean(),
    })
    .superRefine((entry, ctx) => {
        if (entry.isClosed) {
            return;
        }

        const isOpenValid = TIME_24H_REGEX.test(entry.openTime);
        const isCloseValid = TIME_24H_REGEX.test(entry.closeTime);

        if (!isOpenValid) {
            ctx.addIssue({
                code: 'custom',
                message: STORE_HOURS_VALIDATION_MESSAGES.TIME_FORMAT,
                path: ['openTime'],
            });
        }

        if (!isCloseValid) {
            ctx.addIssue({
                code: 'custom',
                message: STORE_HOURS_VALIDATION_MESSAGES.TIME_FORMAT,
                path: ['closeTime'],
            });
            return;
        }

        if (isOpenValid && entry.closeTime <= entry.openTime) {
            ctx.addIssue({
                code: 'custom',
                message: STORE_HOURS_VALIDATION_MESSAGES.CLOSE_AFTER_OPEN,
                path: ['closeTime'],
            });
        }
    });

export const storeHoursFormSchema = z.object({
    storeHours: z.array(dailyStoreHoursSchema).length(DAYS_OF_WEEK.length),
});

export type StoreHoursFormValues = z.infer<typeof storeHoursFormSchema>;

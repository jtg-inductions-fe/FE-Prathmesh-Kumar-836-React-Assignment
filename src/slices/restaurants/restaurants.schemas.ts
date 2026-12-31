import { z } from 'zod';

import { createRequiredStringSchema } from '@utils';

import {
    DIETARY_TYPES,
    RESTAURANT,
    RESTAURANT_VALIDATION_MESSAGES,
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

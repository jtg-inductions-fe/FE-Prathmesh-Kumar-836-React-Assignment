import { z } from 'zod';

import { createRequiredStringSchema } from '@utils';

import type { DietaryType } from './restaurants.types';

const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 80;
const MIN_ADDRESS_LENGTH = 5;
const MAX_ADDRESS_LENGTH = 160;
const MAX_DELIVERY_TIME_LENGTH = 30;
const MAX_CUISINE_LENGTH = 40;

const DIETARY_TYPES = [
    'veg',
    'non-veg',
    'both',
] as const satisfies readonly DietaryType[];

export const RESTAURANT_VALIDATION_MESSAGES = {
    NAME_REQUIRED: 'Restaurant name is required',
    NAME_MIN: `Restaurant name must be at least ${MIN_NAME_LENGTH} characters`,
    NAME_MAX: `Restaurant name must be at most ${MAX_NAME_LENGTH} characters`,
    CUISINES_REQUIRED: 'Enter at least one cuisine (comma-separated)',
    CUISINE_MAX: `Each cuisine must be at most ${MAX_CUISINE_LENGTH} characters`,
    ADDRESS_REQUIRED: 'Address is required',
    ADDRESS_MIN: `Address must be at least ${MIN_ADDRESS_LENGTH} characters`,
    ADDRESS_MAX: `Address must be at most ${MAX_ADDRESS_LENGTH} characters`,
    DELIVERY_TIME_REQUIRED: 'Delivery time estimate is required',
    DELIVERY_TIME_MAX: `Delivery time must be at most ${MAX_DELIVERY_TIME_LENGTH} characters`,
    IMAGE_URL_REQUIRED: 'Image URL is required',
    IMAGE_URL_INVALID: 'Enter a valid http or https image URL',
} as const;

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
        RESTAURANT_VALIDATION_MESSAGES.NAME_REQUIRED,
        {
            value: MIN_NAME_LENGTH,
            message: RESTAURANT_VALIDATION_MESSAGES.NAME_MIN,
        },
        {
            value: MAX_NAME_LENGTH,
            message: RESTAURANT_VALIDATION_MESSAGES.NAME_MAX,
        },
    ),
    cuisines: z
        .string()
        .trim()
        .refine(
            (value) => parseCuisinesInput(value).length > 0,
            RESTAURANT_VALIDATION_MESSAGES.CUISINES_REQUIRED,
        )
        .refine(
            (value) =>
                parseCuisinesInput(value).every(
                    (cuisine) => cuisine.length <= MAX_CUISINE_LENGTH,
                ),
            RESTAURANT_VALIDATION_MESSAGES.CUISINE_MAX,
        ),
    address: createRequiredStringSchema(
        RESTAURANT_VALIDATION_MESSAGES.ADDRESS_REQUIRED,
        {
            value: MIN_ADDRESS_LENGTH,
            message: RESTAURANT_VALIDATION_MESSAGES.ADDRESS_MIN,
        },
        {
            value: MAX_ADDRESS_LENGTH,
            message: RESTAURANT_VALIDATION_MESSAGES.ADDRESS_MAX,
        },
    ),
    deliveryTimeLabel: createRequiredStringSchema(
        RESTAURANT_VALIDATION_MESSAGES.DELIVERY_TIME_REQUIRED,
        undefined,
        {
            value: MAX_DELIVERY_TIME_LENGTH,
            message: RESTAURANT_VALIDATION_MESSAGES.DELIVERY_TIME_MAX,
        },
    ),
    dietaryType: z.enum(DIETARY_TYPES),
    imageUrl: z
        .string()
        .trim()
        .min(1, RESTAURANT_VALIDATION_MESSAGES.IMAGE_URL_REQUIRED)
        .refine(
            isValidHttpUrl,
            RESTAURANT_VALIDATION_MESSAGES.IMAGE_URL_INVALID,
        ),
    isOpen: z.boolean(),
});

export type RestaurantFormValues = z.infer<typeof restaurantFormSchema>;

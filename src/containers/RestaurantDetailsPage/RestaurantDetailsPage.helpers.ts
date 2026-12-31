import {
    type DailyStoreHours,
    DEFAULT_STORE_HOURS,
    MENU_CATEGORIES,
    type MenuItem,
    type Restaurant,
} from '@slices';

import {
    DETAILS_TEXT,
    PREFERRED_DEFAULT_CATEGORY,
    WEEKDAY_NAMES,
} from './RestaurantDetailsPage.constants';

const formatTimeLabel = (time24: string): string => {
    const [hourText, minuteText] = time24.split(':');
    const hours = Number(hourText);
    const minutes = Number(minuteText);

    if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
        return time24;
    }

    const period = hours >= 12 ? 'PM' : 'AM';
    const hour12 = hours % 12 || 12;
    return `${hour12}:${String(minutes).padStart(2, '0')} ${period}`;
};

export const getTodayHoursSummary = (restaurant: Restaurant): string => {
    if (!restaurant.isOpen) {
        return DETAILS_TEXT.RESTAURANT_CLOSED;
    }

    const todayName = WEEKDAY_NAMES[new Date().getDay()];
    const todayHours: DailyStoreHours | undefined = restaurant.storeHours.find(
        (entry) => entry.day === todayName,
    );

    if (!todayHours || todayHours.isClosed) {
        return DETAILS_TEXT.HOURS_CLOSED_TODAY;
    }

    return DETAILS_TEXT.HOURS_OPEN(
        formatTimeLabel(todayHours.openTime),
        formatTimeLabel(todayHours.closeTime),
    );
};

export const getInitialCategory = (items: MenuItem[]): string => {
    if (items.some((item) => item.category === PREFERRED_DEFAULT_CATEGORY)) {
        return PREFERRED_DEFAULT_CATEGORY;
    }

    const firstPopulated = MENU_CATEGORIES.find((category) =>
        items.some((item) => item.category === category),
    );

    return firstPopulated ?? MENU_CATEGORIES[0];
};

export const normalizeStoreHours = (
    storeHours: DailyStoreHours[],
): DailyStoreHours[] =>
    DEFAULT_STORE_HOURS.map(
        (fallback) =>
            storeHours.find((entry) => entry.day === fallback.day) ?? {
                ...fallback,
            },
    );

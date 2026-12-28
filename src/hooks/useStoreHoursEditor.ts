import { useUpdateRestaurantMutation } from '@services';
import { type FormEvent, useState } from 'react';

import { useUpdateRestaurantMutation } from '@services';
import { useForm } from 'react-hook-form';
import { useUpdateRestaurantMutation } from '@services';
import { zodResolver } from '@hookform/resolvers/zod';

import { useUpdateRestaurantMutation } from '@services';
import {
    type DailyStoreHours,
    DEFAULT_STORE_HOURS,
    type Restaurant,
    showNotification,
    storeHoursFormSchema,
    type StoreHoursFormValues,
    updateRestaurantStoreHours,
} from '@slices';

import { useUpdateRestaurantMutation } from '@services';
import { useAppDispatch } from './store.hooks';

type StoreHoursEditorOptions = {
    restaurant: Restaurant | null;
    isOwnRestaurant: boolean;
    normalizeHours: (hours: DailyStoreHours[]) => DailyStoreHours[];
    onSuccessMessage: (restaurantName: string) => string;
};

/**
 * Encapsulates owner daily store-hours modal state, RHF validation, and Redux persistence.
 */
export const useStoreHoursEditor = ({
    restaurant,
    isOwnRestaurant,
    normalizeHours,
    onSuccessMessage,
}: StoreHoursEditorOptions) => {
    const dispatch = useAppDispatch();
    const [updateRestaurantRequest] = useUpdateRestaurantMutation();
    const [isStoreHoursOpen, setIsStoreHoursOpen] = useState(false);

    const storeHoursForm = useForm<StoreHoursFormValues>({
        resolver: zodResolver(storeHoursFormSchema),
        defaultValues: {
            storeHours: DEFAULT_STORE_HOURS,
        },
        mode: 'onTouched',
    });

    const handleOpenStoreHours = () => {
        if (!restaurant || !isOwnRestaurant) {
            return;
        }

        storeHoursForm.reset({
            storeHours: normalizeHours(restaurant.storeHours),
        });
        setIsStoreHoursOpen(true);
    };

    const handleCloseStoreHours = () => {
        setIsStoreHoursOpen(false);
    };

    const handleStoreHoursValid = (values: StoreHoursFormValues) => {
        if (!restaurant || !isOwnRestaurant) {
            return;
        }

        dispatch(
            updateRestaurantStoreHours({
                restaurantId: restaurant.id,
                storeHours: values.storeHours,
            }),
        );
        void updateRestaurantRequest({
            ...restaurant,
            storeHours: values.storeHours,
        })
            .unwrap()
            .catch(() => undefined);
        dispatch(
            showNotification({
                message: onSuccessMessage(restaurant.name),
                severity: 'success',
            }),
        );
        handleCloseStoreHours();
    };

    const handleStoreHoursSubmit = (event: FormEvent<HTMLFormElement>) => {
        void storeHoursForm.handleSubmit(handleStoreHoursValid)(event);
    };

    return {
        isStoreHoursOpen,
        control: storeHoursForm.control,
        handleOpenStoreHours,
        handleCloseStoreHours,
        handleStoreHoursSubmit,
    };
};

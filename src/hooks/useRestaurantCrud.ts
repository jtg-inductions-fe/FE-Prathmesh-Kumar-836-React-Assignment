import { type FormEvent, useCallback, useState } from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import type { RestaurantFormMode } from '@containers';
import {
    useCreateRestaurantMutation,
    useDeleteRestaurantMutation,
    useUpdateRestaurantMutation,
} from '@services';
import {
    addRestaurant,
    DEFAULT_STORE_HOURS,
    deleteRestaurant,
    parseCuisinesInput,
    type Restaurant,
    restaurantFormSchema,
    type RestaurantFormValues,
    showNotification,
    updateRestaurant,
} from '@slices';

import { useAppDispatch } from './store.hooks';

type RestaurantCrudOptions = {
    ownerId?: string;
    defaultRating: number;
    notifications: {
        CREATE_SUCCESS: (name: string) => string;
        UPDATE_SUCCESS: (name: string) => string;
        DELETE_SUCCESS: (name: string) => string;
    };
};

const EMPTY_FORM_VALUES: RestaurantFormValues = {
    name: '',
    cuisines: '',
    address: '',
    deliveryTimeLabel: '',
    dietaryType: 'both',
    imageUrl: '',
    isOpen: true,
};

/**
 * Encapsulates owner restaurant create, edit, and delete state, RHF validation, and Redux/API persistence.
 */
export const useRestaurantCrud = ({
    ownerId,
    defaultRating,
    notifications,
}: RestaurantCrudOptions) => {
    const dispatch = useAppDispatch();
    const [createRestaurantRequest] = useCreateRestaurantMutation();
    const [updateRestaurantRequest] = useUpdateRestaurantMutation();
    const [deleteRestaurantRequest] = useDeleteRestaurantMutation();

    const [formDialogOpen, setFormDialogOpen] = useState(false);
    const [formMode, setFormMode] = useState<RestaurantFormMode>('create');
    const [editingRestaurant, setEditingRestaurant] =
        useState<Restaurant | null>(null);
    const [restaurantPendingDelete, setRestaurantPendingDelete] =
        useState<Restaurant | null>(null);

    const restaurantForm = useForm<RestaurantFormValues>({
        resolver: zodResolver(restaurantFormSchema),
        defaultValues: EMPTY_FORM_VALUES,
        mode: 'onTouched',
    });

    const handleOpenCreateDialog = () => {
        setFormMode('create');
        setEditingRestaurant(null);
        restaurantForm.reset(EMPTY_FORM_VALUES);
        setFormDialogOpen(true);
    };

    const handleOpenEditDialog = useCallback(
        (restaurant: Restaurant) => {
            setFormMode('edit');
            setEditingRestaurant(restaurant);
            restaurantForm.reset({
                name: restaurant.name,
                cuisines: restaurant.cuisines.join(', '),
                address: restaurant.address,
                deliveryTimeLabel: restaurant.deliveryTimeLabel,
                dietaryType: restaurant.dietaryType,
                imageUrl: restaurant.imageUrl,
                isOpen: restaurant.isOpen,
            });
            setFormDialogOpen(true);
        },
        [restaurantForm],
    );

    const handleCloseFormDialog = () => {
        setFormDialogOpen(false);
        setEditingRestaurant(null);
    };

    const saveRestaurantAsync = async (values: RestaurantFormValues) => {
        const trimmedName = values.name.trim();
        const parsedCuisines = parseCuisinesInput(values.cuisines);

        if (formMode === 'edit' && editingRestaurant) {
            const updatedRestaurant: Restaurant = {
                ...editingRestaurant,
                name: trimmedName,
                cuisines: parsedCuisines,
                address: values.address.trim(),
                deliveryTimeLabel: values.deliveryTimeLabel.trim(),
                dietaryType: values.dietaryType,
                imageUrl: values.imageUrl.trim(),
                isOpen: values.isOpen,
            };

            dispatch(updateRestaurant(updatedRestaurant));
            await updateRestaurantRequest(updatedRestaurant)
                .unwrap()
                .catch(() => undefined);

            dispatch(
                showNotification({
                    message: notifications.UPDATE_SUCCESS(trimmedName),
                    severity: 'success',
                }),
            );
            handleCloseFormDialog();
            return;
        }

        if (!ownerId) {
            return;
        }

        const draftRestaurant: Restaurant = {
            id: crypto.randomUUID(),
            ownerId,
            name: trimmedName,
            cuisines: parsedCuisines,
            address: values.address.trim(),
            rating: defaultRating,
            deliveryTimeLabel: values.deliveryTimeLabel.trim(),
            dietaryType: values.dietaryType,
            imageUrl: values.imageUrl.trim(),
            isOpen: values.isOpen,
            storeHours: DEFAULT_STORE_HOURS,
            createdAt: new Date().toISOString(),
        };

        const savedRestaurant = await createRestaurantRequest(draftRestaurant)
            .unwrap()
            .catch(() => draftRestaurant);

        dispatch(addRestaurant(savedRestaurant));
        dispatch(
            showNotification({
                message: notifications.CREATE_SUCCESS(trimmedName),
                severity: 'success',
            }),
        );
        handleCloseFormDialog();
    };

    const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
        void restaurantForm.handleSubmit(saveRestaurantAsync)(event);
    };

    const handleConfirmDelete = () => {
        if (!restaurantPendingDelete) {
            return;
        }

        const targetId = restaurantPendingDelete.id;
        const targetName = restaurantPendingDelete.name;

        dispatch(deleteRestaurant(targetId));
        void deleteRestaurantRequest(targetId)
            .unwrap()
            .catch(() => undefined);

        dispatch(
            showNotification({
                message: notifications.DELETE_SUCCESS(targetName),
                severity: 'success',
            }),
        );
        setRestaurantPendingDelete(null);
    };

    return {
        formDialogOpen,
        formMode,
        control: restaurantForm.control,
        isSubmitting: restaurantForm.formState.isSubmitting,
        restaurantPendingDelete,
        handleOpenCreateDialog,
        handleOpenEditDialog,
        handleCloseFormDialog,
        handleFormSubmit,
        requestDeleteRestaurant: setRestaurantPendingDelete,
        handleConfirmDelete,
        handleCancelDelete: () => setRestaurantPendingDelete(null),
    };
};

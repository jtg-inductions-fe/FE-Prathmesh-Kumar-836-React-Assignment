import { type FormEvent, useCallback, useState } from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import type { MenuItemFormMode } from '@components';
import {
    useCreateMenuItemMutation,
    useDeleteMenuItemMutation,
    useUpdateMenuItemMutation,
} from '@services';
import {
    addMenuItem,
    deleteMenuItem,
    MENU_CATEGORIES,
    type MenuCategory,
    type MenuItem,
    menuItemFormSchema,
    type MenuItemFormValues,
    showNotification,
    updateMenuItem,
    updateMenuItemStock,
} from '@slices';

import { useAppDispatch } from './store.hooks';

type MenuItemCrudOptions = {
    restaurantId?: string;
    isOwnRestaurant: boolean;
    activeCategory: string;
    onCategorySaved: (category: MenuCategory) => void;
    notifications: {
        MENU_ITEM_CREATED: (name: string) => string;
        MENU_ITEM_UPDATED: (name: string) => string;
        MENU_ITEM_DELETED: (name: string) => string;
        MENU_ITEM_MARKED_OUT_OF_STOCK: (name: string) => string;
        MENU_ITEM_RESTOCKED: (name: string, stock: number) => string;
    };
};

const resolveCategory = (value: string): MenuCategory =>
    MENU_CATEGORIES.find((category) => category === value) ??
    MENU_CATEGORIES[0];

const getDefaultMenuItemValues = (
    category: MenuCategory,
): MenuItemFormValues => ({
    name: '',
    description: '',
    category,
    price: '',
    stock: '',
    isVeg: true,
    imageUrl: '',
});

const toMenuItemFormValues = (item: MenuItem): MenuItemFormValues => ({
    name: item.name,
    description: item.description,
    category: item.category,
    price: String(item.price),
    stock: String(item.stock),
    isVeg: item.isVeg,
    imageUrl: item.imageUrl,
});

/**
 * Encapsulates owner menu-item create, edit, delete, and stock editing state and Redux actions.
 */
export const useMenuItemCrud = ({
    restaurantId,
    isOwnRestaurant,
    activeCategory,
    onCategorySaved,
    notifications,
}: MenuItemCrudOptions) => {
    const dispatch = useAppDispatch();
    const [createMenuItemRequest] = useCreateMenuItemMutation();
    const [updateMenuItemRequest] = useUpdateMenuItemMutation();
    const [deleteMenuItemRequest] = useDeleteMenuItemMutation();

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formMode, setFormMode] = useState<MenuItemFormMode>('create');
    const [editingMenuItem, setEditingMenuItem] = useState<MenuItem | null>(
        null,
    );
    const [menuItemPendingDelete, setMenuItemPendingDelete] =
        useState<MenuItem | null>(null);

    const menuItemForm = useForm<MenuItemFormValues>({
        resolver: zodResolver(menuItemFormSchema),
        defaultValues: getDefaultMenuItemValues(
            resolveCategory(activeCategory),
        ),
        mode: 'onTouched',
    });

    const handleOpenCreateMenuItem = useCallback(() => {
        setFormMode('create');
        setEditingMenuItem(null);
        menuItemForm.reset(
            getDefaultMenuItemValues(resolveCategory(activeCategory)),
        );
        setIsFormOpen(true);
    }, [activeCategory, menuItemForm]);

    const handleOpenEditMenuItem = useCallback(
        (item: MenuItem) => {
            setFormMode('edit');
            setEditingMenuItem(item);
            menuItemForm.reset(toMenuItemFormValues(item));
            setIsFormOpen(true);
        },
        [menuItemForm],
    );

    const handleCloseFormDialog = () => {
        setIsFormOpen(false);
        setEditingMenuItem(null);
    };

    const handleFormValid = async (values: MenuItemFormValues) => {
        if (!restaurantId || !isOwnRestaurant) {
            return;
        }

        const price = Math.round(Number(values.price) * 100) / 100;
        const stock = Number(values.stock);
        const trimmedName = values.name.trim();
        const trimmedDescription = values.description.trim();
        const trimmedImageUrl = values.imageUrl.trim();

        if (formMode === 'edit' && editingMenuItem) {
            const updatedMenuItem: MenuItem = {
                ...editingMenuItem,
                name: trimmedName,
                description: trimmedDescription,
                category: values.category,
                price,
                stock,
                isVeg: values.isVeg,
                imageUrl: trimmedImageUrl,
            };

            dispatch(updateMenuItem(updatedMenuItem));
            await updateMenuItemRequest(updatedMenuItem)
                .unwrap()
                .catch(() => undefined);

            dispatch(
                showNotification({
                    message: notifications.MENU_ITEM_UPDATED(trimmedName),
                    severity: 'success',
                }),
            );
        } else {
            const draftMenuItem: MenuItem = {
                id: crypto.randomUUID(),
                restaurantId,
                name: trimmedName,
                description: trimmedDescription,
                category: values.category,
                price,
                stock,
                isVeg: values.isVeg,
                imageUrl: trimmedImageUrl,
                createdAt: new Date().toISOString(),
            };

            const savedMenuItem = await createMenuItemRequest(draftMenuItem)
                .unwrap()
                .catch(() => draftMenuItem);

            dispatch(addMenuItem(savedMenuItem));
            dispatch(
                showNotification({
                    message: notifications.MENU_ITEM_CREATED(trimmedName),
                    severity: 'success',
                }),
            );
        }

        onCategorySaved(values.category);
        handleCloseFormDialog();
    };

    const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
        void menuItemForm.handleSubmit(handleFormValid)(event);
    };

    const handleOwnerStockChange = useCallback(
        (item: MenuItem, nextStock: number) => {
            if (!isOwnRestaurant) {
                return;
            }

            dispatch(updateMenuItemStock({ id: item.id, stock: nextStock }));
            void updateMenuItemRequest({ ...item, stock: nextStock })
                .unwrap()
                .catch(() => undefined);

            if (nextStock === 0 && item.stock > 0) {
                dispatch(
                    showNotification({
                        message: notifications.MENU_ITEM_MARKED_OUT_OF_STOCK(
                            item.name,
                        ),
                        severity: 'warning',
                    }),
                );
            } else if (item.stock === 0 && nextStock > 0) {
                dispatch(
                    showNotification({
                        message: notifications.MENU_ITEM_RESTOCKED(
                            item.name,
                            nextStock,
                        ),
                        severity: 'success',
                    }),
                );
            }
        },
        [dispatch, isOwnRestaurant, notifications, updateMenuItemRequest],
    );

    const handleConfirmDeleteMenuItem = () => {
        if (!menuItemPendingDelete || !isOwnRestaurant) {
            return;
        }

        const targetId = menuItemPendingDelete.id;
        const targetName = menuItemPendingDelete.name;

        dispatch(deleteMenuItem(targetId));
        void deleteMenuItemRequest(targetId)
            .unwrap()
            .catch(() => undefined);
        dispatch(
            showNotification({
                message: notifications.MENU_ITEM_DELETED(targetName),
                severity: 'success',
            }),
        );
        setMenuItemPendingDelete(null);
    };

    return {
        isFormOpen,
        formMode,
        control: menuItemForm.control,
        menuItemPendingDelete,
        handleOpenCreateMenuItem,
        handleOpenEditMenuItem,
        handleCloseFormDialog,
        handleFormSubmit,
        handleOwnerStockChange,
        requestDeleteMenuItem: setMenuItemPendingDelete,
        handleConfirmDeleteMenuItem,
        handleCancelDeleteMenuItem: () => setMenuItemPendingDelete(null),
    };
};

import { Controller } from 'react-hook-form';

import {
    Button,
    Dialog,
    FormControlLabel,
    MenuItem,
    Switch,
    TextField,
} from '@mui/material';

import { MENU_CATEGORIES } from '@slices';

import { MENU_ITEM_FORM_DEFAULTS } from './MenuItemFormDialog.constants';
import {
    StyledDialogActions,
    StyledDialogContent,
    StyledDialogTitle,
    StyledFormRow,
    StyledFormStack,
} from './MenuItemFormDialog.styles';
import type { MenuItemFormDialogProps } from './MenuItemFormDialog.types';
import { FormTextField } from '../FormTextField';

/**
 * Reusable modal dialog with React Hook Form controls for creating or editing a menu item.
 */
export const MenuItemFormDialog = ({
    isOpen,
    mode,
    control,
    categories = MENU_CATEGORIES,
    isSubmitting = false,
    onClose,
    onSubmit,
}: MenuItemFormDialogProps) => {
    const isEdit = mode === 'edit';

    return (
        <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth>
            <StyledDialogTitle>
                {isEdit
                    ? MENU_ITEM_FORM_DEFAULTS.EDIT_TITLE
                    : MENU_ITEM_FORM_DEFAULTS.CREATE_TITLE}
            </StyledDialogTitle>

            <StyledFormStack component="form" onSubmit={onSubmit} noValidate>
                <StyledDialogContent>
                    <StyledFormStack>
                        <FormTextField
                            name="name"
                            control={control}
                            label={MENU_ITEM_FORM_DEFAULTS.FIELDS.NAME_LABEL}
                            placeholder={
                                MENU_ITEM_FORM_DEFAULTS.FIELDS.NAME_PLACEHOLDER
                            }
                            required
                            fullWidth
                        />

                        <FormTextField
                            name="description"
                            control={control}
                            label={
                                MENU_ITEM_FORM_DEFAULTS.FIELDS.DESCRIPTION_LABEL
                            }
                            placeholder={
                                MENU_ITEM_FORM_DEFAULTS.FIELDS
                                    .DESCRIPTION_PLACEHOLDER
                            }
                            multiline
                            minRows={2}
                            required
                            fullWidth
                        />

                        <Controller
                            name="category"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    select
                                    required
                                    fullWidth
                                    label={
                                        MENU_ITEM_FORM_DEFAULTS.FIELDS
                                            .CATEGORY_LABEL
                                    }
                                    helperText={'\u00A0'}
                                >
                                    {categories.map((category) => (
                                        <MenuItem
                                            key={category}
                                            value={category}
                                        >
                                            {category}
                                        </MenuItem>
                                    ))}
                                </TextField>
                            )}
                        />

                        <StyledFormRow>
                            <FormTextField
                                name="price"
                                control={control}
                                type="number"
                                label={
                                    MENU_ITEM_FORM_DEFAULTS.FIELDS.PRICE_LABEL
                                }
                                placeholder={
                                    MENU_ITEM_FORM_DEFAULTS.FIELDS
                                        .PRICE_PLACEHOLDER
                                }
                                slotProps={{
                                    htmlInput: { min: 1, step: 'any' },
                                }}
                                required
                                fullWidth
                            />

                            <FormTextField
                                name="stock"
                                control={control}
                                type="number"
                                label={
                                    MENU_ITEM_FORM_DEFAULTS.FIELDS.STOCK_LABEL
                                }
                                placeholder={
                                    MENU_ITEM_FORM_DEFAULTS.FIELDS
                                        .STOCK_PLACEHOLDER
                                }
                                slotProps={{
                                    htmlInput: { min: 0, step: 1 },
                                }}
                                required
                                fullWidth
                            />
                        </StyledFormRow>

                        <FormTextField
                            name="imageUrl"
                            control={control}
                            label={
                                MENU_ITEM_FORM_DEFAULTS.FIELDS.IMAGE_URL_LABEL
                            }
                            placeholder={
                                MENU_ITEM_FORM_DEFAULTS.FIELDS
                                    .IMAGE_URL_PLACEHOLDER
                            }
                            required
                            fullWidth
                        />

                        <Controller
                            name="isVeg"
                            control={control}
                            render={({ field }) => (
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={field.value}
                                            onChange={(_, checked) =>
                                                field.onChange(checked)
                                            }
                                        />
                                    }
                                    label={
                                        MENU_ITEM_FORM_DEFAULTS.FIELDS
                                            .IS_VEG_LABEL
                                    }
                                />
                            )}
                        />
                    </StyledFormStack>
                </StyledDialogContent>

                <StyledDialogActions>
                    <Button
                        variant="outlined"
                        color="inherit"
                        onClick={onClose}
                        disabled={isSubmitting}
                    >
                        {MENU_ITEM_FORM_DEFAULTS.CANCEL_LABEL}
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={isSubmitting}
                    >
                        {isEdit
                            ? MENU_ITEM_FORM_DEFAULTS.EDIT_SUBMIT_LABEL
                            : MENU_ITEM_FORM_DEFAULTS.CREATE_SUBMIT_LABEL}
                    </Button>
                </StyledDialogActions>
            </StyledFormStack>
        </Dialog>
    );
};

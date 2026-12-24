import { Controller } from 'react-hook-form';

import {
    Button,
    Dialog,
    FormControlLabel,
    MenuItem,
    Switch,
    TextField,
} from '@mui/material';

import { RESTAURANT_FORM_DEFAULTS } from './RestaurantFormDialog.constants';
import {
    StyledDialogActions,
    StyledDialogContent,
    StyledDialogTitle,
    StyledFormRow,
    StyledFormStack,
} from './RestaurantFormDialog.styles';
import type { RestaurantFormDialogProps } from './RestaurantFormDialog.types';
import { FormTextField } from '../FormTextField';

/**
 * Reusable modal dialog with React Hook Form controls for creating or editing a restaurant.
 */
export const RestaurantFormDialog = ({
    isOpen,
    mode,
    control,
    isSubmitting = false,
    onClose,
    onSubmit,
}: RestaurantFormDialogProps) => {
    const isEdit = mode === 'edit';

    return (
        <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth>
            <StyledDialogTitle>
                {isEdit
                    ? RESTAURANT_FORM_DEFAULTS.EDIT_TITLE
                    : RESTAURANT_FORM_DEFAULTS.CREATE_TITLE}
            </StyledDialogTitle>

            <StyledFormStack component="form" onSubmit={onSubmit} noValidate>
                <StyledDialogContent>
                    <StyledFormStack>
                        <FormTextField
                            name="name"
                            control={control}
                            label={RESTAURANT_FORM_DEFAULTS.FIELDS.NAME_LABEL}
                            placeholder={
                                RESTAURANT_FORM_DEFAULTS.FIELDS.NAME_PLACEHOLDER
                            }
                            required
                            fullWidth
                        />

                        <FormTextField
                            name="cuisines"
                            control={control}
                            label={
                                RESTAURANT_FORM_DEFAULTS.FIELDS.CUISINES_LABEL
                            }
                            placeholder={
                                RESTAURANT_FORM_DEFAULTS.FIELDS
                                    .CUISINES_PLACEHOLDER
                            }
                            required
                            fullWidth
                        />

                        <FormTextField
                            name="address"
                            control={control}
                            label={
                                RESTAURANT_FORM_DEFAULTS.FIELDS.ADDRESS_LABEL
                            }
                            placeholder={
                                RESTAURANT_FORM_DEFAULTS.FIELDS
                                    .ADDRESS_PLACEHOLDER
                            }
                            required
                            fullWidth
                        />

                        <StyledFormRow>
                            <FormTextField
                                name="deliveryTimeLabel"
                                control={control}
                                label={
                                    RESTAURANT_FORM_DEFAULTS.FIELDS
                                        .DELIVERY_TIME_LABEL
                                }
                                placeholder={
                                    RESTAURANT_FORM_DEFAULTS.FIELDS
                                        .DELIVERY_TIME_PLACEHOLDER
                                }
                                required
                                fullWidth
                            />

                            <Controller
                                name="dietaryType"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        select
                                        required
                                        fullWidth
                                        label={
                                            RESTAURANT_FORM_DEFAULTS.FIELDS
                                                .DIETARY_TYPE_LABEL
                                        }
                                        helperText={'\u00A0'}
                                    >
                                        {RESTAURANT_FORM_DEFAULTS.DIETARY_OPTIONS.map(
                                            (option) => (
                                                <MenuItem
                                                    key={option.value}
                                                    value={option.value}
                                                >
                                                    {option.label}
                                                </MenuItem>
                                            ),
                                        )}
                                    </TextField>
                                )}
                            />
                        </StyledFormRow>

                        <FormTextField
                            name="imageUrl"
                            control={control}
                            label={
                                RESTAURANT_FORM_DEFAULTS.FIELDS.IMAGE_URL_LABEL
                            }
                            placeholder={
                                RESTAURANT_FORM_DEFAULTS.FIELDS
                                    .IMAGE_URL_PLACEHOLDER
                            }
                            required
                            fullWidth
                        />

                        <Controller
                            name="isOpen"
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
                                        RESTAURANT_FORM_DEFAULTS.FIELDS
                                            .IS_OPEN_LABEL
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
                        {RESTAURANT_FORM_DEFAULTS.CANCEL_LABEL}
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={isSubmitting}
                    >
                        {isEdit
                            ? RESTAURANT_FORM_DEFAULTS.EDIT_SUBMIT_LABEL
                            : RESTAURANT_FORM_DEFAULTS.CREATE_SUBMIT_LABEL}
                    </Button>
                </StyledDialogActions>
            </StyledFormStack>
        </Dialog>
    );
};

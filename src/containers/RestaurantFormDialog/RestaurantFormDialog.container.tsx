import { Controller } from 'react-hook-form';

import {
    Button,
    Dialog,
    FormControlLabel,
    MenuItem,
    Stack,
    Switch,
    TextField,
} from '@mui/material';

import { FormTextField } from '@components';

import { RESTAURANT_FORM_DEFAULTS } from './RestaurantFormDialog.constants';
import {
    StyledDialogActions,
    StyledDialogContent,
    StyledDialogTitle,
    StyledFormRow,
} from './RestaurantFormDialog.styles';
import type { RestaurantFormDialogContainerProps } from './RestaurantFormDialog.types';

/**
 * Connected modal dialog container for creating or editing a restaurant.
 */
export const RestaurantFormDialogContainer = ({
    isOpen,
    mode,
    control,
    isSubmitting = false,
    onClose,
    onSubmit,
}: RestaurantFormDialogContainerProps) => {
    const isEdit = mode === 'edit';

    return (
        <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth>
            <StyledDialogTitle>
                {isEdit
                    ? RESTAURANT_FORM_DEFAULTS.EDIT_TITLE
                    : RESTAURANT_FORM_DEFAULTS.CREATE_TITLE}
            </StyledDialogTitle>

            <Stack component="form" onSubmit={onSubmit} noValidate>
                <StyledDialogContent>
                    <Stack spacing={1.5} pt={1}>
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
                    </Stack>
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
            </Stack>
        </Dialog>
    );
};

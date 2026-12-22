import { Controller, useFieldArray, useWatch } from 'react-hook-form';

import { Button, Dialog, FormControlLabel, Switch } from '@mui/material';

import { STORE_HOURS_DIALOG_DEFAULTS } from './StoreHoursDialog.constants';
import {
    StyledDayHeader,
    StyledDayLabel,
    StyledDayRow,
    StyledDialogActions,
    StyledDialogContent,
    StyledDialogForm,
    StyledDialogTitle,
    StyledFormStack,
    StyledSubtitle,
    StyledTimeFieldsRow,
} from './StoreHoursDialog.styles';
import type { StoreHoursDialogProps } from './StoreHoursDialog.types';
import { FormTextField } from '../FormTextField';

/**
 * Reusable modal dialog allowing owners to edit daily opening/closing times and closed days.
 */
export const StoreHoursDialog = ({
    isOpen,
    restaurantName,
    control,
    isSubmitting = false,
    onClose,
    onSubmit,
}: StoreHoursDialogProps) => {
    const { fields } = useFieldArray({
        control,
        name: 'storeHours',
    });
    const watchedHours = useWatch({
        control,
        name: 'storeHours',
    });

    return (
        <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth>
            <StyledDialogTitle>
                {STORE_HOURS_DIALOG_DEFAULTS.TITLE}
            </StyledDialogTitle>

            <StyledDialogForm component="form" onSubmit={onSubmit} noValidate>
                <StyledDialogContent>
                    <StyledSubtitle variant="body2" color="text.secondary">
                        {STORE_HOURS_DIALOG_DEFAULTS.SUBTITLE(restaurantName)}
                    </StyledSubtitle>

                    <StyledFormStack>
                        {fields.map((field, index) => {
                            const isClosed = Boolean(
                                watchedHours?.[index]?.isClosed ??
                                    field.isClosed,
                            );

                            return (
                                <StyledDayRow key={field.id} variant="outlined">
                                    <StyledDayHeader>
                                        <StyledDayLabel variant="subtitle2">
                                            {field.day}
                                        </StyledDayLabel>

                                        <Controller
                                            name={`storeHours.${index}.isClosed`}
                                            control={control}
                                            render={({
                                                field: closedField,
                                            }) => (
                                                <FormControlLabel
                                                    control={
                                                        <Switch
                                                            checked={
                                                                !closedField.value
                                                            }
                                                            onChange={(
                                                                _,
                                                                checked,
                                                            ) =>
                                                                closedField.onChange(
                                                                    !checked,
                                                                )
                                                            }
                                                        />
                                                    }
                                                    label={
                                                        closedField.value
                                                            ? STORE_HOURS_DIALOG_DEFAULTS.STATUS_CLOSED
                                                            : STORE_HOURS_DIALOG_DEFAULTS.STATUS_OPEN
                                                    }
                                                />
                                            )}
                                        />
                                    </StyledDayHeader>

                                    <StyledTimeFieldsRow>
                                        <FormTextField
                                            name={`storeHours.${index}.openTime`}
                                            control={control}
                                            type="time"
                                            size="small"
                                            label={
                                                STORE_HOURS_DIALOG_DEFAULTS.OPEN_TIME_LABEL
                                            }
                                            disabled={isClosed}
                                            slotProps={{
                                                inputLabel: { shrink: true },
                                            }}
                                            fullWidth
                                        />

                                        <FormTextField
                                            name={`storeHours.${index}.closeTime`}
                                            control={control}
                                            type="time"
                                            size="small"
                                            label={
                                                STORE_HOURS_DIALOG_DEFAULTS.CLOSE_TIME_LABEL
                                            }
                                            disabled={isClosed}
                                            slotProps={{
                                                inputLabel: { shrink: true },
                                            }}
                                            fullWidth
                                        />
                                    </StyledTimeFieldsRow>
                                </StyledDayRow>
                            );
                        })}
                    </StyledFormStack>
                </StyledDialogContent>

                <StyledDialogActions>
                    <Button
                        variant="outlined"
                        onClick={onClose}
                        disabled={isSubmitting}
                    >
                        {STORE_HOURS_DIALOG_DEFAULTS.CANCEL_LABEL}
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={isSubmitting}
                    >
                        {STORE_HOURS_DIALOG_DEFAULTS.SAVE_LABEL}
                    </Button>
                </StyledDialogActions>
            </StyledDialogForm>
        </Dialog>
    );
};

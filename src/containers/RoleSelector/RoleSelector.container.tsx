import { Controller } from 'react-hook-form';

import { FormControl, FormLabel, Radio, Typography } from '@mui/material';

import { ROLE_SELECTOR } from './RoleSelector.constants';
import { StyledRoleCard, StyledRoleGrid } from './RoleSelector.styles';
import type { RoleSelectorContainerProps } from './RoleSelector.types';

/**
 * Sign-up role selector container backed by RHF Controller and MUI RadioGroup.
 */
export const RoleSelectorContainer = ({
    control,
    disabled = false,
}: RoleSelectorContainerProps) => (
    <Controller
        name="role"
        control={control}
        render={({ field }) => (
            <FormControl component="fieldset" disabled={disabled}>
                <FormLabel component="legend">
                    {ROLE_SELECTOR.HEADING}
                </FormLabel>

                <StyledRoleGrid
                    value={field.value}
                    onChange={(_event, nextValue) => field.onChange(nextValue)}
                >
                    {ROLE_SELECTOR.OPTIONS.map((option) => (
                        <StyledRoleCard
                            key={option.value}
                            component="label"
                            selected={field.value === option.value}
                            disabled={disabled}
                        >
                            <Radio
                                value={option.value}
                                size="small"
                                disabled={disabled}
                            />
                            <Typography variant="subtitle2">
                                {option.label}
                            </Typography>
                        </StyledRoleCard>
                    ))}
                </StyledRoleGrid>
            </FormControl>
        )}
    />
);

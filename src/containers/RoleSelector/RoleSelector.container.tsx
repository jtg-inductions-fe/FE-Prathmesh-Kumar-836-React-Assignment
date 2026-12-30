import { Controller } from 'react-hook-form';

import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { FormControl } from '@mui/material';

import { ROLE_SELECTOR } from './RoleSelector.constants';
import {
    StyledRoleCard,
    StyledRoleGrid,
    StyledRoleLabel,
    StyledRoleLegend,
    StyledRoleRadio,
    StyledSelectedBadge,
} from './RoleSelector.styles';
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
                <StyledRoleLegend component="legend">
                    {ROLE_SELECTOR.HEADING}
                </StyledRoleLegend>

                <StyledRoleGrid
                    value={field.value}
                    onChange={(_event, nextValue) => field.onChange(nextValue)}
                >
                    {ROLE_SELECTOR.OPTIONS.map((option) => {
                        const isSelected = field.value === option.value;
                        return (
                            <StyledRoleCard
                                key={option.value}
                                component="label"
                                selected={isSelected}
                                disabled={disabled}
                            >
                                <StyledRoleRadio
                                    value={option.value}
                                    size="small"
                                    disabled={disabled}
                                />
                                <StyledRoleLabel variant="body2">
                                    {option.label}
                                </StyledRoleLabel>
                                {isSelected && (
                                    <StyledSelectedBadge aria-hidden="true">
                                        <CheckCircleIcon fontSize="small" />
                                    </StyledSelectedBadge>
                                )}
                            </StyledRoleCard>
                        );
                    })}
                </StyledRoleGrid>
            </FormControl>
        )}
    />
);

import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { Typography } from '@mui/material';

import { ROLE_SELECTOR } from './RoleSelector.constants';
import {
    RoleCardButton,
    RoleGrid,
    RoleLabel,
    RoleSelectorRoot,
    SelectedBadge,
} from './RoleSelector.styles';
import type { RoleSelectorProps } from './RoleSelector.types';

/**
 * Role selection cards for Customer and Restaurant Partner during Sign Up.
 */
export const RoleSelector = ({
    value,
    onChange,
    heading = ROLE_SELECTOR.HEADING,
}: RoleSelectorProps) => (
    <RoleSelectorRoot role="radiogroup" aria-label={heading}>
        <Typography variant="subtitle2">{heading}</Typography>
        <RoleGrid>
            {ROLE_SELECTOR.OPTIONS.map((option) => {
                const isSelected = value === option.value;
                return (
                    <RoleCardButton
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        selected={isSelected}
                        onClick={() => onChange(option.value)}
                    >
                        {isSelected ? (
                            <RadioButtonCheckedIcon
                                color="primary"
                                fontSize="small"
                            />
                        ) : (
                            <RadioButtonUncheckedIcon
                                color="action"
                                fontSize="small"
                            />
                        )}
                        <RoleLabel variant="body2">{option.label}</RoleLabel>
                        {isSelected && (
                            <SelectedBadge aria-hidden="true">
                                <CheckCircleIcon fontSize="small" />
                            </SelectedBadge>
                        )}
                    </RoleCardButton>
                );
            })}
        </RoleGrid>
    </RoleSelectorRoot>
);

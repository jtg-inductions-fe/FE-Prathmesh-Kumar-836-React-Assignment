import { useId, useRef } from 'react';

import type { KeyboardEvent } from 'react';

import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { Typography } from '@mui/material';

import { ROLE_SELECTOR } from './RoleSelector.constants';
import {
    StyledRoleCardButton,
    StyledRoleGrid,
    StyledRoleLabel,
    StyledRoleSelectorRoot,
    StyledSelectedBadge,
} from './RoleSelector.styles';
import type { RoleSelectorProps } from './RoleSelector.types';

/**
 * Role selection cards for Customer and Restaurant Partner during Sign Up.
 */
export const RoleSelector = ({
    value,
    onChange,
    heading = ROLE_SELECTOR.HEADING,
    disabled = false,
}: RoleSelectorProps) => {
    const headingId = useId();
    const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const options = ROLE_SELECTOR.OPTIONS;

    const handleOptionKeyDown = (
        event: KeyboardEvent<HTMLButtonElement>,
        index: number,
    ) => {
        if (disabled) {
            return;
        }

        let nextIndex: number | null = null;

        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
            nextIndex = (index + 1) % options.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
            nextIndex = (index - 1 + options.length) % options.length;
        }

        if (nextIndex === null) {
            return;
        }

        event.preventDefault();
        onChange(options[nextIndex].value);
        optionRefs.current[nextIndex]?.focus();
    };

    return (
        <StyledRoleSelectorRoot role="radiogroup" aria-labelledby={headingId}>
            <Typography id={headingId} variant="subtitle2">
                {heading}
            </Typography>
            <StyledRoleGrid>
                {options.map((option, index) => {
                    const isSelected = value === option.value;
                    return (
                        <StyledRoleCardButton
                            key={option.value}
                            ref={(element) => {
                                optionRefs.current[index] = element;
                            }}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            disabled={disabled}
                            tabIndex={disabled ? -1 : isSelected ? 0 : -1}
                            selected={isSelected}
                            onClick={() => {
                                if (!disabled) {
                                    onChange(option.value);
                                }
                            }}
                            onKeyDown={(event) =>
                                handleOptionKeyDown(event, index)
                            }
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
                            <StyledRoleLabel variant="body2">
                                {option.label}
                            </StyledRoleLabel>
                            {isSelected && (
                                <StyledSelectedBadge
                                    component="span"
                                    aria-hidden="true"
                                >
                                    <CheckCircleIcon fontSize="small" />
                                </StyledSelectedBadge>
                            )}
                        </StyledRoleCardButton>
                    );
                })}
            </StyledRoleGrid>
        </StyledRoleSelectorRoot>
    );
};

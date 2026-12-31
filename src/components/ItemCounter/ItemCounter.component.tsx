import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

import { QUANTITY_STEPPER_DEFAULTS } from './ItemCounter.constants';
import {
    StyledItemCounter,
    StyledQuantityText,
    StyledStepperButton,
} from './ItemCounter.styles';
import type { ItemCounterProps } from './ItemCounter.types';

/**
 * Reusable increment/decrement quantity stepper control.
 */
export const ItemCounter = ({
    quantity,
    onIncrement,
    onDecrement,
    disableIncrement = false,
    disableDecrement = false,
    decrementAriaLabel = QUANTITY_STEPPER_DEFAULTS.DECREASE_ARIA_LABEL,
    incrementAriaLabel = QUANTITY_STEPPER_DEFAULTS.INCREASE_ARIA_LABEL,
    fullWidth = true,
}: ItemCounterProps) => (
    <StyledItemCounter fullWidth={fullWidth}>
        <StyledStepperButton
            size="small"
            disabled={disableDecrement}
            aria-label={decrementAriaLabel}
            onClick={onDecrement}
        >
            <RemoveIcon fontSize="small" />
        </StyledStepperButton>

        <StyledQuantityText variant="body2">{quantity}</StyledQuantityText>

        <StyledStepperButton
            size="small"
            disabled={disableIncrement}
            aria-label={incrementAriaLabel}
            onClick={onIncrement}
        >
            <AddIcon fontSize="small" />
        </StyledStepperButton>
    </StyledItemCounter>
);

import { type ChangeEvent, useState } from 'react';

import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

import {
    StyledStockEditor,
    StyledStockInput,
    StyledStockStepperButton,
} from './StockEditor.styles';
import type { StockEditorProps } from './StockEditor.types';

/**
 * Compact numeric stepper and direct input control for editing inventory stock levels.
 */
export const StockEditor = ({
    value,
    max,
    onChange,
    decreaseAriaLabel,
    increaseAriaLabel,
    inputAriaLabel,
}: StockEditorProps) => {
    const [stockDraft, setStockDraft] = useState<string | null>(null);

    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        const rawValue = event.target.value;

        if (rawValue === '') {
            setStockDraft('');
            return;
        }

        if (!/^\d+$/.test(rawValue)) {
            return;
        }

        const clamped = Math.min(max, Number(rawValue));
        setStockDraft(String(clamped));
        onChange(clamped);
    };

    const handleInputBlur = () => {
        if (stockDraft === '') {
            onChange(0);
        }

        setStockDraft(null);
    };

    return (
        <StyledStockEditor>
            <StyledStockStepperButton
                size="small"
                disabled={value <= 0}
                aria-label={decreaseAriaLabel}
                onClick={() => {
                    setStockDraft(null);
                    onChange(Math.max(0, value - 1));
                }}
            >
                <RemoveIcon fontSize="small" />
            </StyledStockStepperButton>

            <StyledStockInput
                type="number"
                variant="standard"
                size="small"
                value={stockDraft ?? String(value)}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                slotProps={{
                    input: { disableUnderline: true },
                    htmlInput: {
                        min: 0,
                        max,
                        step: 1,
                        'aria-label': inputAriaLabel,
                    },
                }}
            />

            <StyledStockStepperButton
                size="small"
                disabled={value >= max}
                aria-label={increaseAriaLabel}
                onClick={() => {
                    setStockDraft(null);
                    onChange(Math.min(max, value + 1));
                }}
            >
                <AddIcon fontSize="small" />
            </StyledStockStepperButton>
        </StyledStockEditor>
    );
};

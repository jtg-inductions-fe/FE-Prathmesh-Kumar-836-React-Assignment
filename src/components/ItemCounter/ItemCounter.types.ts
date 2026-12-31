export type ItemCounterProps = {
    quantity: number;
    onIncrement: () => void;
    onDecrement: () => void;
    disableIncrement?: boolean;
    disableDecrement?: boolean;
    decrementAriaLabel?: string;
    incrementAriaLabel?: string;
    fullWidth?: boolean;
};

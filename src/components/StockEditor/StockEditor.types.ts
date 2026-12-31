export type StockEditorProps = {
    value: number;
    max: number;
    onChange: (nextValue: number) => void;
    decreaseAriaLabel: string;
    increaseAriaLabel: string;
    inputAriaLabel: string;
};

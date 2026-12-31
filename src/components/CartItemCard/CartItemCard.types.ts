export type CartItemCardProps = {
    name: string;
    imageUrl: string;
    isVeg: boolean;
    price: number;
    stock: number;
    quantity: number;
    lineTotal: number;
    onIncrement: () => void;
    onDecrement: () => void;
    onRemove: () => void;
};

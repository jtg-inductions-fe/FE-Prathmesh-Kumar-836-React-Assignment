export type RestaurantCardDietaryType = 'veg' | 'non-veg' | 'both';

export type RestaurantCardProps = {
    name: string;
    cuisines: string[];
    rating: number;
    deliveryTimeLabel: string;
    dietaryType: RestaurantCardDietaryType;
    imageUrl: string;
    isOpen: boolean;
    detailsPath: string;
    openLabel?: string;
    closedLabel?: string;
    onEdit?: () => void;
    onDelete?: () => void;
    editAriaLabel?: string;
    deleteAriaLabel?: string;
};

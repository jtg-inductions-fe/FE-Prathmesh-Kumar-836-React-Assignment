import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

import { MENU_ITEM_CARD_DEFAULTS } from './MenuItemCard.constants';
import {
    StyledAddToCartButton,
    StyledCartActionSlot,
    StyledMenuItemBody,
    StyledMenuItemCard,
    StyledMenuItemDescription,
    StyledMenuItemFooter,
    StyledMenuItemHeader,
    StyledMenuItemMain,
    StyledMenuItemMedia,
    StyledMenuItemMeta,
    StyledMenuItemPrice,
    StyledMenuItemTitle,
    StyledOutOfStockButton,
    StyledOutOfStockSubtext,
    StyledOwnerActions,
    StyledQuantityStepper,
    StyledQuantityText,
    StyledStepperButton,
    StyledStockChip,
} from './MenuItemCard.styles';
import type { MenuItemCardProps } from './MenuItemCard.types';
import { DietaryEmblem } from '../DietaryEmblem';

/**
 * Reusable menu item card showing dish details, stock status, optional owner controls, and Add to Cart actions.
 */
export const MenuItemCard = ({
    name,
    description,
    price,
    stock,
    isVeg,
    imageUrl,
    cartQuantity = 0,
    onAddToCart,
    onDecrementFromCart,
    ownerActions,
    addToCartLabel = MENU_ITEM_CARD_DEFAULTS.ADD_TO_CART_LABEL,
    outOfStockLabel = MENU_ITEM_CARD_DEFAULTS.OUT_OF_STOCK_LABEL,
    cannotAddLabel = MENU_ITEM_CARD_DEFAULTS.CANNOT_ADD_LABEL,
}: MenuItemCardProps) => {
    const isOutOfStock = stock <= 0;
    const showCartControls = Boolean(onAddToCart);
    const showFooter = Boolean(ownerActions || showCartControls);

    const renderCartControl = () => {
        if (!onAddToCart) {
            return null;
        }

        if (isOutOfStock) {
            return (
                <StyledOutOfStockButton variant="contained" disabled>
                    <span>{outOfStockLabel}</span>
                    <StyledOutOfStockSubtext variant="caption">
                        {cannotAddLabel}
                    </StyledOutOfStockSubtext>
                </StyledOutOfStockButton>
            );
        }

        if (cartQuantity > 0 && onDecrementFromCart) {
            return (
                <StyledQuantityStepper>
                    <StyledStepperButton
                        size="small"
                        aria-label={MENU_ITEM_CARD_DEFAULTS.DECREASE_QUANTITY_ARIA(
                            name,
                        )}
                        onClick={onDecrementFromCart}
                    >
                        <RemoveIcon fontSize="small" />
                    </StyledStepperButton>

                    <StyledQuantityText variant="body2">
                        {cartQuantity}
                    </StyledQuantityText>

                    <StyledStepperButton
                        size="small"
                        disabled={cartQuantity >= stock}
                        aria-label={MENU_ITEM_CARD_DEFAULTS.INCREASE_QUANTITY_ARIA(
                            name,
                        )}
                        onClick={onAddToCart}
                    >
                        <AddIcon fontSize="small" />
                    </StyledStepperButton>
                </StyledQuantityStepper>
            );
        }

        return (
            <StyledAddToCartButton
                variant="contained"
                startIcon={<AddIcon />}
                onClick={onAddToCart}
            >
                {addToCartLabel}
            </StyledAddToCartButton>
        );
    };

    return (
        <StyledMenuItemCard>
            <StyledMenuItemMain>
                <StyledMenuItemMedia
                    component="img"
                    image={imageUrl}
                    alt={name}
                />

                <StyledMenuItemBody>
                    <StyledMenuItemHeader>
                        <StyledMenuItemTitle variant="h4" component="h3">
                            {name}
                        </StyledMenuItemTitle>
                        <DietaryEmblem
                            dietaryType={isVeg ? 'veg' : 'non-veg'}
                        />
                    </StyledMenuItemHeader>

                    <StyledMenuItemDescription
                        variant="body2"
                        color="text.secondary"
                    >
                        {description}
                    </StyledMenuItemDescription>

                    <StyledMenuItemMeta>
                        <StyledMenuItemPrice variant="body1">
                            {`${MENU_ITEM_CARD_DEFAULTS.CURRENCY_SYMBOL}${price}`}
                        </StyledMenuItemPrice>

                        <StyledStockChip
                            size="small"
                            inStock={!isOutOfStock}
                            label={MENU_ITEM_CARD_DEFAULTS.STOCK_LABEL(stock)}
                        />
                    </StyledMenuItemMeta>
                </StyledMenuItemBody>
            </StyledMenuItemMain>

            {showFooter && (
                <StyledMenuItemFooter>
                    {ownerActions && (
                        <StyledOwnerActions>{ownerActions}</StyledOwnerActions>
                    )}
                    {showCartControls && (
                        <StyledCartActionSlot>
                            {renderCartControl()}
                        </StyledCartActionSlot>
                    )}
                </StyledMenuItemFooter>
            )}
        </StyledMenuItemCard>
    );
};

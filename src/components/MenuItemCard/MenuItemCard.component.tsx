import AddIcon from '@mui/icons-material/Add';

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
    StyledStockChip,
} from './MenuItemCard.styles';
import type { MenuItemCardProps } from './MenuItemCard.types';
import { DietaryEmblem } from '../DietaryEmblem';
import { ItemCounter } from '../ItemCounter';
import { StockEditor } from '../StockEditor';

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
    onStockChange,
    maxStock = MENU_ITEM_CARD_DEFAULTS.MAX_STOCK,
    ownerActions,
    addToCartLabel = MENU_ITEM_CARD_DEFAULTS.ADD_TO_CART_LABEL,
    outOfStockLabel = MENU_ITEM_CARD_DEFAULTS.OUT_OF_STOCK_LABEL,
    cannotAddLabel = MENU_ITEM_CARD_DEFAULTS.CANNOT_ADD_LABEL,
}: MenuItemCardProps) => {
    const isOutOfStock = stock <= 0;
    const showCartControls = Boolean(onAddToCart);
    const showStockControls = Boolean(onStockChange && !onAddToCart);
    const showFooter = Boolean(
        ownerActions || showCartControls || showStockControls,
    );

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
                <ItemCounter
                    quantity={cartQuantity}
                    onIncrement={onAddToCart}
                    onDecrement={onDecrementFromCart}
                    disableIncrement={cartQuantity >= stock}
                    decrementAriaLabel={MENU_ITEM_CARD_DEFAULTS.DECREASE_QUANTITY_ARIA(
                        name,
                    )}
                    incrementAriaLabel={MENU_ITEM_CARD_DEFAULTS.INCREASE_QUANTITY_ARIA(
                        name,
                    )}
                />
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
                            label={
                                isOutOfStock
                                    ? outOfStockLabel
                                    : MENU_ITEM_CARD_DEFAULTS.STOCK_LABEL(stock)
                            }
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
                    {showStockControls && onStockChange && (
                        <StockEditor
                            value={stock}
                            max={maxStock}
                            onChange={onStockChange}
                            decreaseAriaLabel={MENU_ITEM_CARD_DEFAULTS.DECREASE_STOCK_ARIA(
                                name,
                            )}
                            increaseAriaLabel={MENU_ITEM_CARD_DEFAULTS.INCREASE_STOCK_ARIA(
                                name,
                            )}
                            inputAriaLabel={MENU_ITEM_CARD_DEFAULTS.STOCK_INPUT_ARIA(
                                name,
                            )}
                        />
                    )}
                </StyledMenuItemFooter>
            )}
        </StyledMenuItemCard>
    );
};

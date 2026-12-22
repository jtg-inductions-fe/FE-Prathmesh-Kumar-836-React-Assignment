import { type ChangeEvent, useState } from 'react';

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
    StyledStockEditor,
    StyledStockInput,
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
    onStockChange,
    maxStock = MENU_ITEM_CARD_DEFAULTS.MAX_STOCK,
    ownerActions,
    addToCartLabel = MENU_ITEM_CARD_DEFAULTS.ADD_TO_CART_LABEL,
    outOfStockLabel = MENU_ITEM_CARD_DEFAULTS.OUT_OF_STOCK_LABEL,
    cannotAddLabel = MENU_ITEM_CARD_DEFAULTS.CANNOT_ADD_LABEL,
}: MenuItemCardProps) => {
    const [stockDraft, setStockDraft] = useState<string | null>(null);

    const isOutOfStock = stock <= 0;
    const showCartControls = Boolean(onAddToCart);
    const showStockControls = Boolean(onStockChange && !onAddToCart);
    const showFooter = Boolean(
        ownerActions || showCartControls || showStockControls,
    );

    const handleStockInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        if (!onStockChange) {
            return;
        }

        const rawValue = event.target.value;

        if (rawValue === '') {
            setStockDraft('');
            return;
        }

        if (!/^\d+$/.test(rawValue)) {
            return;
        }

        const clamped = Math.min(maxStock, Number(rawValue));
        setStockDraft(String(clamped));
        onStockChange(clamped);
    };

    const handleStockInputBlur = () => {
        if (onStockChange && stockDraft === '') {
            onStockChange(0);
        }

        setStockDraft(null);
    };

    const renderStockEditor = () => {
        if (!onStockChange) {
            return null;
        }

        return (
            <StyledStockEditor>
                <StyledStepperButton
                    size="small"
                    disabled={stock <= 0}
                    aria-label={MENU_ITEM_CARD_DEFAULTS.DECREASE_STOCK_ARIA(
                        name,
                    )}
                    onClick={() => {
                        setStockDraft(null);
                        onStockChange(Math.max(0, stock - 1));
                    }}
                >
                    <RemoveIcon fontSize="small" />
                </StyledStepperButton>

                <StyledStockInput
                    type="number"
                    variant="standard"
                    size="small"
                    value={stockDraft ?? String(stock)}
                    onChange={handleStockInputChange}
                    onBlur={handleStockInputBlur}
                    slotProps={{
                        input: { disableUnderline: true },
                        htmlInput: {
                            min: 0,
                            max: maxStock,
                            step: 1,
                            'aria-label':
                                MENU_ITEM_CARD_DEFAULTS.STOCK_INPUT_ARIA(name),
                        },
                    }}
                />

                <StyledStepperButton
                    size="small"
                    disabled={stock >= maxStock}
                    aria-label={MENU_ITEM_CARD_DEFAULTS.INCREASE_STOCK_ARIA(
                        name,
                    )}
                    onClick={() => {
                        setStockDraft(null);
                        onStockChange(Math.min(maxStock, stock + 1));
                    }}
                >
                    <AddIcon fontSize="small" />
                </StyledStepperButton>
            </StyledStockEditor>
        );
    };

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
                    {showStockControls && renderStockEditor()}
                </StyledMenuItemFooter>
            )}
        </StyledMenuItemCard>
    );
};

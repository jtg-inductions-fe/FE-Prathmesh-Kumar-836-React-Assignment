import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { Button, Typography } from '@mui/material';

import { CART_ITEM_CARD_DEFAULTS } from './CartItemCard.constants';
import {
    StyledCartItemBody,
    StyledCartItemCard,
    StyledCartItemFooter,
    StyledCartItemMedia,
    StyledCartItemTitle,
    StyledCartItemTitleRow,
    StyledCartItemTop,
} from './CartItemCard.styles';
import type { CartItemCardProps } from './CartItemCard.types';
import { DietaryEmblem } from '../DietaryEmblem';
import { ItemCounter } from '../ItemCounter';

/**
 * Cart line-item card displaying dish details, unit/line pricing, quantity counter, and remove button.
 */
export const CartItemCard = ({
    name,
    imageUrl,
    isVeg,
    price,
    stock,
    quantity,
    lineTotal,
    onIncrement,
    onDecrement,
    onRemove,
}: CartItemCardProps) => (
    <StyledCartItemCard variant="outlined">
        <StyledCartItemMedia component="img" image={imageUrl} alt={name} />

        <StyledCartItemBody>
            <StyledCartItemTop>
                <StyledCartItemTitleRow>
                    <DietaryEmblem dietaryType={isVeg ? 'veg' : 'non-veg'} />
                    <StyledCartItemTitle variant="subtitle1" component="h2">
                        {name}
                    </StyledCartItemTitle>
                </StyledCartItemTitleRow>

                <Typography variant="subtitle2" fontWeight={700}>
                    {`${CART_ITEM_CARD_DEFAULTS.CURRENCY_SYMBOL}${lineTotal}`}
                </Typography>
            </StyledCartItemTop>

            <Typography variant="caption" color="text.secondary">
                {CART_ITEM_CARD_DEFAULTS.UNIT_PRICE_LABEL(price)}
            </Typography>

            <StyledCartItemFooter>
                <ItemCounter
                    quantity={quantity}
                    fullWidth={false}
                    disableIncrement={quantity >= stock}
                    decrementAriaLabel={CART_ITEM_CARD_DEFAULTS.DECREASE_QUANTITY_ARIA(
                        name,
                    )}
                    incrementAriaLabel={CART_ITEM_CARD_DEFAULTS.INCREASE_QUANTITY_ARIA(
                        name,
                    )}
                    onDecrement={onDecrement}
                    onIncrement={onIncrement}
                />

                <Button
                    size="small"
                    color="error"
                    startIcon={<DeleteOutlineOutlinedIcon fontSize="small" />}
                    onClick={onRemove}
                    aria-label={CART_ITEM_CARD_DEFAULTS.REMOVE_ITEM_ARIA(name)}
                >
                    {CART_ITEM_CARD_DEFAULTS.REMOVE_LABEL}
                </Button>
            </StyledCartItemFooter>
        </StyledCartItemBody>
    </StyledCartItemCard>
);

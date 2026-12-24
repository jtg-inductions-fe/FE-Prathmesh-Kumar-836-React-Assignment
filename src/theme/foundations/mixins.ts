import type { Theme } from '@mui/material/styles';
import type {
    CSSProperties,
    MixinsOptions,
} from '@mui/material/styles/createMixins';

import { LAYOUT } from '@constants';

/**
 * Creates a CSS block for clamping text to a specified number of lines
 * @param lines - Number of Lines to clamp
 * @returns Returns Line clamp CSS properties
 */
const lineClamp = (lines: number = 1): CSSProperties => ({
    display: '-webkit-box',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: lines,
});

/**
 * Centers children both horizontally and vertically using flexbox.
 */
const flexCenter = (): CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
});

/**
 * Arranges flex children in a vertical column.
 */
const flexColumn = (): CSSProperties => ({
    display: 'flex',
    flexDirection: 'column',
});

/**
 * Aligns flex children vertically along the y-axis.
 */
const flexAlignCenter = (): CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
});

/**
 * Vertically centers flex children while distributing them with space-between.
 */
const flexBetween = (): CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
});

const mixinsUtil: MixinsOptions = {
    lineClamp,
    flexCenter,
    flexColumn,
    flexAlignCenter,
    flexBetween,
};

const mixinsStyle = (theme: Theme): MixinsOptions => {
    const { typography, shape } = theme;
    return {
        /**
         * Applies uniform width, minimum height, and border radius for form controls.
         */
        formControl: (): CSSProperties => ({
            width: '100%',
            minHeight: typography.pxToRem(LAYOUT.FORM_CONTROL.HEIGHT),
            borderRadius: shape.borderRadius,
        }),
    };
};

export const mixins = { mixinsUtil, mixinsStyle };

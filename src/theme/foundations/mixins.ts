import type {
    CSSProperties,
    MixinsOptions,
} from '@mui/material/styles/createMixins';

import { HTML_FONT_SIZE, LAYOUT } from '@constants';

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
 * Aligns flex children vertically along the cross axis.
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

/**
 * Applies unified width, minimum height, and border radius for interactive form controls.
 */
const formControl = (): CSSProperties => ({
    width: '100%',
    minHeight: `${LAYOUT.FORM_CONTROL.HEIGHT / HTML_FONT_SIZE}rem`,
    borderRadius: LAYOUT.borderRadius.md,
});

export const mixins: MixinsOptions = {
    lineClamp,
    flexCenter,
    flexColumn,
    flexAlignCenter,
    flexBetween,
    formControl,
};

import { IconButton, Stack, TextField } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledStockEditor = styled(Stack)(({ theme }) => {
    const { palette, spacing, shape } = theme;
    return {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flex: 1,
        minWidth: 0,
        border: `1px solid ${palette.divider}`,
        borderRadius: shape.md,
        paddingInline: spacing(0.5),
        minHeight: spacing(9),
        backgroundColor: palette.background.paper,
    };
});

export const StyledStockStepperButton = styled(IconButton)(({ theme }) => {
    const { palette } = theme;
    return {
        color: palette.primary.main,
    };
});

export const StyledStockInput = styled(TextField)(({ theme }) => {
    const { spacing, typography, breakpoints } = theme;
    return {
        width: spacing(10),
        [breakpoints.up('md')]: {
            width: spacing(12),
        },
        '& input': {
            textAlign: 'center',
            fontWeight: typography.fontWeightBold,
            fontSize: typography.body2.fontSize,
            paddingBlock: spacing(1),
            paddingInline: 0,
            MozAppearance: 'textfield',
        },
        '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button':
            {
                WebkitAppearance: 'none',
                margin: 0,
            },
    };
});

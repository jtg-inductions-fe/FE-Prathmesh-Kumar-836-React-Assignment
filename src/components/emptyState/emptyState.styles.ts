import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

export const EmptyRoot = styled('div')(
    ({ theme: { spacing, layout, palette, mixins } }) => ({
        ...mixins.flexBox({ flexDirection: 'column' }),
        textAlign: 'center',
        gap: spacing(2),
        padding: spacing(8),
        borderRadius: layout.borderRadius.lg,
        border: `1px dashed ${palette.divider}`,
        backgroundColor: palette.background.paper,
    }),
);

export const EmptyIconWrapper = styled(Box)(
    ({
        theme: {
            layout,
            palette,
            mixins,
            spacing,
            typography: { pxToRem },
        },
    }) => ({
        ...mixins.flexBox(),
        width: pxToRem(12),
        height: pxToRem(12),
        borderRadius: layout.borderRadius.pill,
        backgroundColor: palette.background.default,
        color: palette.text.secondary,
        marginBottom: spacing(1),
    }),
);

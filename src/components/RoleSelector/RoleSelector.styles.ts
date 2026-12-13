import { Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const RoleSelectorRoot = styled('div')(({ theme: { spacing } }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: spacing(2),
}));

export const RoleGrid = styled('div')(
    ({ theme: { spacing, breakpoints } }) => ({
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: spacing(2),
        [breakpoints.up('sm')]: {
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: spacing(3),
        },
    }),
);

export const RoleCardButton = styled('button', {
    shouldForwardProp: (prop) => prop !== 'selected',
})<{ selected: boolean }>(
    ({ theme: { palette, spacing, breakpoints }, selected }) => ({
        position: 'relative',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing(2),
        padding: spacing(3),
        borderRadius: LAYOUT.borderRadius.md,
        border: `1.5px solid ${selected ? palette.primary.main : palette.divider}`,
        backgroundColor: selected
            ? alpha(palette.primary.main, 0.08)
            : palette.background.paper,
        color: palette.text.primary,
        cursor: 'pointer',
        fontFamily: 'inherit',
        textAlign: 'left',
        transition: 'border-color 150ms ease, background-color 150ms ease',
        '&:hover': {
            borderColor: selected
                ? palette.primary.main
                : palette.text.secondary,
        },
        '&:focus-visible': {
            outline: `2px solid ${palette.primary.main}`,
            outlineOffset: 2,
        },
        [breakpoints.up('sm')]: {
            flexDirection: 'column',
            justifyContent: 'center',
            textAlign: 'center',
            paddingBlock: spacing(4),
        },
    }),
);

export const RoleLabel = styled(Typography)(({ theme: { typography } }) => ({
    fontWeight: typography.fontWeightMedium,
}));

export const SelectedBadge = styled('span')(
    ({ theme: { palette, spacing, breakpoints } }) => ({
        position: 'absolute',
        top: spacing(1.5),
        right: spacing(1.5),
        color: palette.primary.main,
        display: 'inline-flex',
        alignItems: 'center',
        [breakpoints.down('sm')]: {
            display: 'none',
        },
    }),
);

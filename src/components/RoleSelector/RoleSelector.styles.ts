import { Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

export const StyledRoleSelectorRoot = styled('div')(
    ({ theme: { spacing, typography, mixins } }) => ({
        ...mixins.flexColumn(),
        gap: spacing(2),
        marginBottom: typography.pxToRem(21),
    }),
);

export const StyledRoleGrid = styled('div')(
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

export const StyledRoleCardButton = styled('button', {
    shouldForwardProp: (prop) => prop !== 'selected',
})<{ selected: boolean }>(
    ({ theme: { palette, spacing, breakpoints, mixins }, selected }) => ({
        ...mixins.flexBetween(),
        ...mixins.formControl(),
        position: 'relative',
        flexDirection: 'row',
        gap: spacing(2),
        padding: spacing(2, 3),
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
            ...mixins.flexCenter(),
            flexDirection: 'column',
            minHeight: 'auto',
            textAlign: 'center',
            paddingBlock: spacing(4),
        },
    }),
);

export const StyledRoleLabel = styled(Typography)(
    ({ theme: { typography } }) => ({
        fontWeight: typography.fontWeightMedium,
    }),
);

export const StyledSelectedBadge = styled('span')(
    ({ theme: { palette, spacing, breakpoints, mixins } }) => ({
        ...mixins.flexAlignCenter(),
        display: 'inline-flex',
        position: 'absolute',
        top: spacing(1.5),
        right: spacing(1.5),
        color: palette.primary.main,
        [breakpoints.down('sm')]: {
            display: 'none',
        },
    }),
);

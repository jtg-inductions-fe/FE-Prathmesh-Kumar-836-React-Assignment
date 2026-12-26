import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Button,
    Chip,
    Stack,
    stepClasses,
    stepConnectorClasses,
    stepIconClasses,
    stepLabelClasses,
    Stepper,
    Typography,
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

import type { OrderStatusTone } from '@slices';

export const StyledOrdersRoot = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints, typography } = theme;
    return {
        width: '100%',
        maxWidth: typography.pxToRem(960),
        marginInline: 'auto',
        gap: spacing(3),
        [breakpoints.up('sm')]: {
            gap: spacing(4),
        },
        [breakpoints.up('md')]: {
            gap: spacing(5),
        },
    };
});

export const StyledOrdersHeader = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        alignItems: 'center',
        textAlign: 'center',
        gap: spacing(0.75),
    };
});

export const StyledOrdersList = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        gap: spacing(2),
        [breakpoints.up('sm')]: {
            gap: spacing(2.5),
        },
    };
});

export const StyledOrderAccordion = styled(Accordion)(({ theme }) => {
    const { palette, shape } = theme;
    return {
        border: `1px solid ${palette.divider}`,
        borderRadius: `${shape.lg}px`,
        boxShadow:
            '0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)',
        overflow: 'hidden',
        '&:before': {
            display: 'none',
        },
        '&.Mui-expanded': {
            margin: 0,
        },
    };
});

export const StyledOrderSummary = styled(AccordionSummary)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        paddingInline: spacing(2),
        paddingBlock: spacing(0.5),
        [breakpoints.up('sm')]: {
            paddingInline: spacing(3),
            paddingBlock: spacing(1),
        },
    };
});

export const StyledOrderSummaryContent = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints, mixins } = theme;
    return {
        width: '100%',
        paddingRight: spacing(1.5),
        gap: spacing(0.75),
        [breakpoints.up('sm')]: {
            ...mixins.flexBetween(),
            flexDirection: 'row',
            alignItems: 'center',
            gap: spacing(2),
        },
    };
});

export const StyledOrderPrimaryInfo = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(0.5),
        minWidth: 0,
        flex: 1,
    };
});

export const StyledOrderMobileTopRow = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexBetween(),
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing(1.5),
    };
});

export const StyledOrderTitleGroup = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexAlignCenter(),
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing(0.75),
        minWidth: 0,
    };
});

export const StyledOrderDesktopVendor = styled(Typography)(({ theme }) => {
    const { breakpoints } = theme;
    return {
        display: 'none',
        [breakpoints.up('sm')]: {
            display: 'inline',
        },
    };
});

export const StyledOrderMobileMeta = styled(Typography)(({ theme }) => {
    const { breakpoints } = theme;
    return {
        [breakpoints.up('sm')]: {
            display: 'none',
        },
    };
});

export const StyledOrderTabletDate = styled(Typography)(({ theme }) => {
    const { breakpoints } = theme;
    return {
        display: 'none',
        [breakpoints.up('sm')]: {
            display: 'block',
        },
        [breakpoints.up('md')]: {
            display: 'none',
        },
    };
});

export const StyledOrderDesktopDate = styled(Typography)(({ theme }) => {
    const { breakpoints } = theme;
    return {
        display: 'none',
        [breakpoints.up('md')]: {
            display: 'inline',
        },
    };
});

export const StyledOrderDesktopMeta = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints, mixins } = theme;
    return {
        display: 'none',
        [breakpoints.up('sm')]: {
            ...mixins.flexAlignCenter(),
            display: 'flex',
            flexDirection: 'row',
            gap: spacing(2),
            flexShrink: 0,
        },
    };
});

export const StyledOrderMobileChipSlot = styled(Stack)(({ theme }) => {
    const { breakpoints } = theme;
    return {
        flexShrink: 0,
        [breakpoints.up('sm')]: {
            display: 'none',
        },
    };
});

export const StyledOrderTotal = styled(Typography)(({ theme }) => {
    const { typography } = theme;
    return {
        fontWeight: typography.fontWeightBold,
        whiteSpace: 'nowrap',
    };
});

export const StyledStatusChip = styled(Chip, {
    shouldForwardProp: (prop) => prop !== 'statusTone',
})<{ statusTone: OrderStatusTone }>(({ theme, statusTone }) => {
    const { palette, typography } = theme;
    const toneColor = palette[statusTone];
    return {
        backgroundColor: alpha(toneColor.main, 0.14),
        color: toneColor.dark,
        fontWeight: typography.fontWeightBold,
    };
});

export const StyledOrderDetails = styled(AccordionDetails)(({ theme }) => {
    const { palette, spacing, breakpoints } = theme;
    return {
        borderTop: `1px solid ${palette.divider}`,
        padding: spacing(2),
        [breakpoints.up('sm')]: {
            padding: spacing(3),
        },
    };
});

export const StyledDetailSplit = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: spacing(2.5),
        [breakpoints.up('md')]: {
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.4fr)',
            gap: spacing(4),
            alignItems: 'start',
        },
        [breakpoints.up('lg')]: {
            gap: spacing(5),
        },
    };
});

export const StyledDetailSection = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(1.25),
        minWidth: 0,
    };
});

export const StyledOrderItemsList = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(0.75),
    };
});

export const StyledOrderItemRow = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexBetween(),
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing(1.5),
    };
});

export const StyledOrderItemLabel = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexAlignCenter(),
        flexDirection: 'row',
        gap: spacing(1),
        minWidth: 0,
    };
});

export const StyledOrderExtraRow = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexBetween(),
        flexDirection: 'row',
        gap: spacing(1.5),
    };
});

export const StyledOrderFooterRow = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexBetween(),
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: spacing(1),
        paddingTop: spacing(0.5),
    };
});

export const StyledRestaurantLinkButton = styled(Button)(() => ({
    alignSelf: 'flex-start',
})) as typeof Button;

export const StyledOwnerDetailStack = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(2),
    };
});

export const StyledOwnerActionsRow = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        flexDirection: 'column',
        alignItems: 'stretch',
        gap: spacing(1.25),
        [breakpoints.up('sm')]: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            gap: spacing(1.5),
        },
    };
});

export const StyledActionHintGroup = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        alignItems: 'center',
        gap: spacing(0.5),
        [breakpoints.up('sm')]: {
            alignItems: 'center',
        },
    };
});

export const StyledOrderStepper = styled(Stepper)(({ theme }) => {
    const { breakpoints, palette, spacing, typography } = theme;
    return {
        paddingTop: spacing(0.5),
        [breakpoints.up('sm')]: {
            [`& .${stepClasses.root}`]: {
                paddingInline: spacing(0.5),
            },
        },
        [`& .${stepConnectorClasses.line}`]: {
            borderColor: palette.divider,
        },
        [`& .${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]:
            {
                borderColor: palette.primary.main,
            },
        [`& .${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: {
            borderColor: palette.primary.main,
        },
        [`& .${stepIconClasses.root}`]: {
            color: palette.divider,
        },
        [`& .${stepIconClasses.text}`]: {
            fill: palette.text.secondary,
            fontWeight: typography.fontWeightBold,
        },
        [`& .${stepIconClasses.root}.${stepIconClasses.active}`]: {
            color: palette.primary.main,
            [`& .${stepIconClasses.text}`]: {
                fill: palette.primary.contrastText,
            },
        },
        [`& .${stepIconClasses.root}.${stepIconClasses.completed}`]: {
            color: palette.primary.main,
        },
        [`& .${stepIconClasses.root}.${stepIconClasses.error}`]: {
            color: palette.error.main,
        },
        [`& .${stepLabelClasses.label}`]: {
            fontSize: typography.pxToRem(12),
            lineHeight: 1.25,
            color: palette.text.secondary,
        },
        [`& .${stepLabelClasses.label}.${stepLabelClasses.alternativeLabel}`]: {
            marginTop: spacing(0.75),
        },
        [`& .${stepLabelClasses.label}.${stepLabelClasses.completed}`]: {
            color: palette.text.primary,
            fontWeight: typography.fontWeightMedium,
        },
        [`& .${stepLabelClasses.label}.${stepLabelClasses.active}`]: {
            color: palette.text.primary,
            fontWeight: typography.fontWeightBold,
        },
        [`& .${stepLabelClasses.label}.${stepLabelClasses.error}`]: {
            color: palette.error.main,
            fontWeight: typography.fontWeightBold,
        },
    };
});

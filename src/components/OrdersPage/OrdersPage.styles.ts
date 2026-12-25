import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Stack,
    Typography,
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

export const StyledOrdersRoot = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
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
        gap: spacing(0.5),
    };
});

export const StyledOrdersList = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(2.5),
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
        paddingInline: spacing(2.5),
        paddingBlock: spacing(1),
        [breakpoints.up('sm')]: {
            paddingInline: spacing(3),
            paddingBlock: spacing(1.5),
        },
    };
});

export const StyledOrderSummaryContent = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints, mixins } = theme;
    return {
        width: '100%',
        paddingRight: spacing(2),
        gap: spacing(1.5),
        [breakpoints.up('sm')]: {
            ...mixins.flexBetween(),
            flexDirection: 'row',
            alignItems: 'center',
        },
    };
});

export const StyledOrderPrimaryInfo = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(0.5),
        minWidth: 0,
    };
});

export const StyledOrderTitleRow = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexAlignCenter(),
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing(1),
    };
});

export const StyledOrderMetaGroup = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints, mixins } = theme;
    return {
        ...mixins.flexAlignCenter(),
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing(1.5),
        [breakpoints.up('sm')]: {
            justifyContent: 'flex-end',
            flexShrink: 0,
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

export const StyledOrderDetails = styled(AccordionDetails)(({ theme }) => {
    const { palette, spacing, breakpoints } = theme;
    return {
        borderTop: `1px solid ${palette.divider}`,
        backgroundColor: alpha(palette.background.default, 0.55),
        padding: spacing(2.5),
        [breakpoints.up('sm')]: {
            padding: spacing(3),
        },
    };
});

export const StyledSummaryDetailStack = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(1.5),
    };
});

export const StyledSummaryDetailRow = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexBetween(),
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing(2),
    };
});

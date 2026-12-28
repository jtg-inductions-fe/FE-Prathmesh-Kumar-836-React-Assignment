import {
    Stack,
    stepClasses,
    stepConnectorClasses,
    stepIconClasses,
    stepLabelClasses,
    Stepper,
} from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledTimelineSection = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(1.25),
        minWidth: 0,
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

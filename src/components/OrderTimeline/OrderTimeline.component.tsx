import {
    Alert,
    AlertTitle,
    Step,
    StepLabel,
    Typography,
    useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';

import { ORDER_TIMELINE_STAGES } from '@slices';

import { ORDER_TIMELINE_TEXT } from './OrderTimeline.constants';
import {
    StyledOrderStepper,
    StyledTimelineSection,
} from './OrderTimeline.styles';
import type { OrderTimelineProps } from './OrderTimeline.types';

/**
 * Responsive read-only order progress stepper supporting linear fulfillment stages and rejection state.
 */
export const OrderTimeline = ({ status }: OrderTimelineProps) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    if (status === 'Rejected') {
        return (
            <StyledTimelineSection>
                <Typography variant="subtitle2" fontWeight={700}>
                    {ORDER_TIMELINE_TEXT.TITLE}
                </Typography>

                <StyledOrderStepper
                    activeStep={1}
                    orientation={isMobile ? 'vertical' : 'horizontal'}
                    alternativeLabel={!isMobile}
                >
                    <Step completed>
                        <StepLabel>
                            {ORDER_TIMELINE_TEXT.PENDING_STAGE_LABEL}
                        </StepLabel>
                    </Step>
                    <Step>
                        <StepLabel error>
                            {ORDER_TIMELINE_TEXT.REJECTED_STAGE_LABEL}
                        </StepLabel>
                    </Step>
                </StyledOrderStepper>

                <Alert severity="error" variant="outlined">
                    <AlertTitle>
                        {ORDER_TIMELINE_TEXT.REJECTED_TITLE}
                    </AlertTitle>
                    {ORDER_TIMELINE_TEXT.REJECTED_DESCRIPTION}
                </Alert>
            </StyledTimelineSection>
        );
    }

    const activeStep =
        status === 'Delivered'
            ? ORDER_TIMELINE_STAGES.length
            : ORDER_TIMELINE_STAGES.indexOf(status);

    return (
        <StyledTimelineSection>
            <Typography variant="subtitle2" fontWeight={700}>
                {ORDER_TIMELINE_TEXT.TITLE}
            </Typography>

            <StyledOrderStepper
                activeStep={activeStep}
                orientation={isMobile ? 'vertical' : 'horizontal'}
                alternativeLabel={!isMobile}
            >
                {ORDER_TIMELINE_STAGES.map((stage) => (
                    <Step key={stage}>
                        <StepLabel>{stage}</StepLabel>
                    </Step>
                ))}
            </StyledOrderStepper>
        </StyledTimelineSection>
    );
};

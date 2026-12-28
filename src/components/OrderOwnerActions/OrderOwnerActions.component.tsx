import { Button, Typography } from '@mui/material';

import { canTransitionOrderStatus } from '@slices';

import {
    ORDER_OWNER_ACTIONS_TEXT,
    OWNER_STAGE_ACTIONS,
} from './OrderOwnerActions.constants';
import {
    StyledActionHintGroup,
    StyledOwnerActionsRow,
} from './OrderOwnerActions.styles';
import type { OrderOwnerActionsProps } from './OrderOwnerActions.types';

/**
 * Owner status-transition controls displaying valid next order actions and progression hints.
 */
export const OrderOwnerActions = ({
    orderId,
    status,
    isUpdating = false,
    onUpdateOrderStatus,
}: OrderOwnerActionsProps) => {
    if (status === 'Delivered' || status === 'Rejected') {
        return (
            <Typography variant="caption" color="text.secondary">
                {status === 'Delivered'
                    ? ORDER_OWNER_ACTIONS_TEXT.COMPLETED_NOTE
                    : ORDER_OWNER_ACTIONS_TEXT.REJECTED_NOTE}
            </Typography>
        );
    }

    const stageConfig = OWNER_STAGE_ACTIONS[status];

    return (
        <StyledOwnerActionsRow>
            {stageConfig.buttons.map((action) => (
                <Button
                    key={action.nextStatus}
                    variant={action.variant}
                    color={action.color}
                    disabled={
                        isUpdating ||
                        !canTransitionOrderStatus(status, action.nextStatus)
                    }
                    onClick={() =>
                        onUpdateOrderStatus(orderId, action.nextStatus)
                    }
                >
                    {action.label}
                </Button>
            ))}

            {stageConfig.disabledHint && (
                <StyledActionHintGroup>
                    <Button variant="outlined" disabled>
                        {stageConfig.disabledHint.buttonLabel}
                    </Button>
                    <Typography variant="caption" color="text.secondary">
                        {stageConfig.disabledHint.caption}
                    </Typography>
                </StyledActionHintGroup>
            )}
        </StyledOwnerActionsRow>
    );
};

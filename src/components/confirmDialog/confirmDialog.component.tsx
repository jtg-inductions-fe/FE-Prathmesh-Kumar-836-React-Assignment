import { Button, Dialog, DialogContentText } from '@mui/material';

import { CONFIRM_DIALOG } from './confirmDialog.constants';
import {
    StyledDialogActions,
    StyledDialogContent,
    StyledDialogTitle,
} from './confirmDialog.styles';
import type { ConfirmDialogProps } from './confirmDialog.types';

/**
 * Reusable confirmation modal for destructive or irreversible actions.
 */
export const ConfirmDialog = ({
    isOpen,
    title,
    message,
    confirmLabel = CONFIRM_DIALOG.CONFIRM,
    cancelLabel = CONFIRM_DIALOG.CANCEL,
    isDestructive = false,
    handleConfirm,
    handleCancel,
}: ConfirmDialogProps) => (
    <Dialog open={isOpen} onClose={handleCancel} maxWidth="xs" fullWidth>
        <StyledDialogTitle>{title}</StyledDialogTitle>
        <StyledDialogContent>
            <DialogContentText>{message}</DialogContentText>
        </StyledDialogContent>
        <StyledDialogActions>
            <Button variant="outlined" color="inherit" onClick={handleCancel}>
                {cancelLabel}
            </Button>
            <Button
                variant="contained"
                color={isDestructive ? 'error' : 'primary'}
                onClick={handleConfirm}
            >
                {confirmLabel}
            </Button>
        </StyledDialogActions>
    </Dialog>
);

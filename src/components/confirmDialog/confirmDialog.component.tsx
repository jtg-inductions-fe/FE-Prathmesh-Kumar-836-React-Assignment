import { Button, Dialog, DialogContentText } from '@mui/material';

import { CONFIRM_DIALOG_TEXT } from './confirmDialog.constants';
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
    open,
    title,
    message,
    confirmLabel = CONFIRM_DIALOG_TEXT.CONFIRM,
    cancelLabel = CONFIRM_DIALOG_TEXT.CANCEL,
    isDestructive = false,
    onConfirm,
    onCancel,
}: ConfirmDialogProps) => (
    <Dialog open={open} onClose={onCancel} maxWidth="xs" fullWidth>
        <StyledDialogTitle>{title}</StyledDialogTitle>
        <StyledDialogContent>
            <DialogContentText>{message}</DialogContentText>
        </StyledDialogContent>
        <StyledDialogActions>
            <Button variant="outlined" color="inherit" onClick={onCancel}>
                {cancelLabel}
            </Button>
            <Button
                variant="contained"
                color={isDestructive ? 'error' : 'primary'}
                onClick={onConfirm}
            >
                {confirmLabel}
            </Button>
        </StyledDialogActions>
    </Dialog>
);

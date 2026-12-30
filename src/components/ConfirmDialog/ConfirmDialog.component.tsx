import {
    Button,
    Dialog,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from '@mui/material';

import { CONFIRM_DIALOG } from './ConfirmDialog.constants';
import { StyledDialogActions } from './ConfirmDialog.styles';
import type { ConfirmDialogProps } from './ConfirmDialog.types';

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
        <DialogTitle
            sx={{
                fontWeight: ({ typography }) => typography.fontWeightMedium,
            }}
        >
            {title}
        </DialogTitle>
        <DialogContent sx={{ paddingTop: 1 }}>
            <DialogContentText>{message}</DialogContentText>
        </DialogContent>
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

import { Alert, alertClasses } from '@mui/material';
import { styled } from '@mui/material/styles';

export const ErrorRoot = styled('div')(({ theme: { spacing } }) => ({
    paddingBlock: spacing(2),
}));

export const StyledErrorAlert = styled(Alert)(
    ({ theme: { layout, spacing } }) => ({
        borderRadius: layout.borderRadius.md,
        alignItems: 'center',
        [`& .${alertClasses.message}`]: {
            flex: 1,
        },
        paddingInline: spacing(4),
        paddingBlock: spacing(3),
    }),
);

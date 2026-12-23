import { Avatar, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledEmptyRoot = styled(Paper)(({ theme }) => {
    const { spacing, palette, mixins } = theme;
    return {
        ...mixins.flexCenter(),
        flexDirection: 'column',
        textAlign: 'center',
        gap: spacing(2),
        padding: spacing(8),
        border: `1px dashed ${palette.divider}`,
    };
});

export const StyledEmptyIconWrapper = styled(Avatar)(({ theme }) => {
    const { palette, spacing } = theme;
    return {
        backgroundColor: palette.background.default,
        color: palette.text.secondary,
        marginBottom: spacing(1),
    };
});

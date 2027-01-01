import { Visibility, VisibilityOff } from '@mui/icons-material';
import { IconButton, InputAdornment, type TextFieldProps } from '@mui/material';

type FormTextFieldSlotPropsParams = {
    slotProps?: TextFieldProps['slotProps'];
    helperText?: TextFieldProps['helperText'];
    isPasswordField: boolean;
    showPassword: boolean;
    disabled?: boolean;
    toggleAriaLabel: string;
    onTogglePassword: () => void;
};

const renderPasswordToggleAdornment = ({
    showPassword,
    disabled,
    toggleAriaLabel,
    onTogglePassword,
}: Pick<
    FormTextFieldSlotPropsParams,
    'showPassword' | 'disabled' | 'toggleAriaLabel' | 'onTogglePassword'
>) => (
    <InputAdornment position="end">
        <IconButton
            aria-label={toggleAriaLabel}
            onClick={onTogglePassword}
            disabled={disabled}
            edge="end"
        >
            {showPassword ? <VisibilityOff /> : <Visibility />}
        </IconButton>
    </InputAdornment>
);

export const getFormTextFieldSlotProps = ({
    slotProps,
    helperText,
    isPasswordField,
    showPassword,
    disabled,
    toggleAriaLabel,
    onTogglePassword,
}: FormTextFieldSlotPropsParams): TextFieldProps['slotProps'] => {
    const customInputProps =
        typeof slotProps?.input === 'function' ? undefined : slotProps?.input;
    const customFormHelperText =
        typeof slotProps?.formHelperText === 'function'
            ? undefined
            : slotProps?.formHelperText;

    return {
        ...slotProps,
        input:
            typeof slotProps?.input === 'function'
                ? slotProps.input
                : {
                      ...customInputProps,
                      ...(isPasswordField && {
                          endAdornment:
                              customInputProps?.endAdornment ??
                              renderPasswordToggleAdornment({
                                  showPassword,
                                  disabled,
                                  toggleAriaLabel,
                                  onTogglePassword,
                              }),
                      }),
                  },
        formHelperText:
            typeof slotProps?.formHelperText === 'function'
                ? slotProps.formHelperText
                : {
                      'aria-hidden': !helperText,
                      ...customFormHelperText,
                  },
    };
};

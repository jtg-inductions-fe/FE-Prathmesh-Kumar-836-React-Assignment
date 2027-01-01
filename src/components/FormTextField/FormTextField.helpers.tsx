import { Visibility, VisibilityOff } from '@mui/icons-material';
import { IconButton, InputAdornment, type TextFieldProps } from '@mui/material';

import { FORM_TEXT_FIELD_DEFAULTS } from './FormTextField.constants';

type FormTextFieldSlotPropsParams = {
    slotProps?: TextFieldProps['slotProps'];
    helperText?: TextFieldProps['helperText'];
    isPasswordField: boolean;
    showPassword: boolean;
    disabled?: boolean;
    handleTogglePassword: () => void;
};

const renderPasswordToggleAdornment = ({
    showPassword,
    disabled,
    handleTogglePassword,
}: Pick<
    FormTextFieldSlotPropsParams,
    'showPassword' | 'disabled' | 'handleTogglePassword'
>) => (
    <InputAdornment position="end">
        <IconButton
            aria-label={
                showPassword
                    ? FORM_TEXT_FIELD_DEFAULTS.HIDE_PASSWORD_ARIA_LABEL
                    : FORM_TEXT_FIELD_DEFAULTS.SHOW_PASSWORD_ARIA_LABEL
            }
            onClick={handleTogglePassword}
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
    handleTogglePassword,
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
                                  handleTogglePassword,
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

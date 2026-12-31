export const STORE_HOURS_DIALOG_DEFAULTS = {
    TITLE: 'Edit Store Hours',
    SUBTITLE: (name: string) =>
        `Update daily opening and closing times for ${name}.`,
    OPEN_TIME_LABEL: 'Opens',
    CLOSE_TIME_LABEL: 'Closes',
    STATUS_OPEN: 'Open',
    STATUS_CLOSED: 'Closed',
    CANCEL_LABEL: 'Cancel',
    SAVE_LABEL: 'Save Hours',
} as const;

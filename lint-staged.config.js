/* This configuration applies ESLint fixes and Prettier formatting to staged files */
export default {
    'src/**/*.{ts,tsx}': ['eslint --fix', 'prettier --write'],
    '*.{json,md,css,scss,html,yml,yaml}': 'prettier --write',
};

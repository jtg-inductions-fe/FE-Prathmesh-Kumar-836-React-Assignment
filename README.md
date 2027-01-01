# ZestPlate

Food delivery web app built with React, TypeScript, Material UI, Redux Toolkit, and React Router.

## Prerequisites

- Node.js v20.17.0 (`.nvmrc`)
- Yarn 4.19.0

## Setup

1. Switch to the project Node version and install dependencies:

    ```bash
    nvm use
    yarn
    ```

2. Create `.env` from `.env.template` if you want to override the default ports or API URL (`VITE_API_BASE_URL=http://localhost:8000`).

3. Start the mock API server and Vite dev server:

    ```bash
    yarn mock:api
    yarn dev
    ```

## Scripts

- `yarn dev`: start the development server
- `yarn mock:api`: run `json-server` on port `8000` with `mock/db.json`
- `yarn build`: run TypeScript checks and build for production
- `yarn lint`: run ESLint
- `yarn lint:fix`: run ESLint with auto-fix
- `yarn prettier`: format files with Prettier

## Project Structure

- `mock/`: `db.json` data for `json-server`
- `src/components/`: reusable UI components
- `src/containers/`: stateful feature containers (`Header`, `LoginForm`, `RoleSelector`, `SignupForm`, `Toast`)
- `src/hooks/`: typed Redux hooks (`useAppDispatch`, `useAppSelector`)
- `src/layout/`: layout shells (`AuthLayout`, `MainLayout`, `RootLayout`)
- `src/pages/`: route pages (`AuthPage`, `ErrorPage`, `NotFoundPage`)
- `src/routes/`: router setup and `RouteGuard`
- `src/services/`: RTK Query API configuration and endpoints
- `src/slices/`: Redux slices and feature helpers
- `src/store/`: Redux store and persistence setup
- `src/theme/`: Material UI theme, palette, typography, and component overrides
- `src/utils/`: shared utility helpers

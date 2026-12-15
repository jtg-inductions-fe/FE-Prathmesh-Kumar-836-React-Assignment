# ZestPlate — Food Delivery Platform UI

A unified food-delivery web platform built with React, TypeScript, and Material UI 6 that adapts its interface and permissions for **Customer** and **Restaurant Partner** roles.

## Tech Stack

- **Frontend:** React 19, TypeScript 5.7
- **UI & Styling:** Material UI 6 (`@mui/material`, `@mui/icons-material`, `@emotion/styled`)
- **Routing:** React Router v7 (`react-router`)
- **State Management:** Redux Toolkit & RTK Query (`@reduxjs/toolkit`, `react-redux`, `redux-persist`)
- **Mock API:** `json-server` (`mock/db.json`)
- **Build Tool:** Vite 6
- **Code Quality:** ESLint 9, Prettier 3, Husky, `lint-staged`

## Getting Started

### Prerequisites

- **Node.js:** `v20.17.0` (defined in `.nvmrc`)
- **Yarn:** `4.19.0` (Berry, configured via `packageManager` and `.yarnrc.yml`)

### Installation

1. **Use the project Node version**

    ```bash
    nvm install
    nvm use
    ```

2. **Install dependencies**

    ```bash
    yarn
    ```

3. **Configure environment variables**

    Copy `.env.template` to `.env` if you need a custom port or mock API URL (`PORT=3000`, `VITE_API_BASE_URL=http://localhost:8000`).

4. **Start the mock API server**

    ```bash
    yarn mock:api
    ```

5. **Run the development server**

    ```bash
    yarn dev
    ```

### Available Scripts

| Command            | Description                                                        |
| ------------------ | ------------------------------------------------------------------ |
| `yarn dev`         | Start Vite development server                                      |
| `yarn mock:api`    | Start local `json-server` mock API on port `8000` (`mock/db.json`) |
| `yarn build`       | Type-check (`tsc -b`) and build production bundle into `dist/`     |
| `yarn build:dev`   | Type-check and build development bundle into `dist/`               |
| `yarn preview`     | Preview the production build locally                               |
| `yarn lint`        | Run ESLint with auto-fix                                           |
| `yarn lint:fix`    | Run ESLint with auto-fix                                           |
| `yarn prettier`    | Format codebase with Prettier                                      |
| `yarn pre-commit`  | Run `lint-staged` checks                                           |
| `yarn postinstall` | Reinstall Husky Git hooks if needed                                |

## Project Structure & Conventions

```text
mock/
└── db.json         # json-server mock database (users, restaurants, menuItems, orders, coupons)

src/
├── assets/         # Static fonts and media
├── components/     # Reusable UI components (<name>/ with .component.tsx, .styles.ts, .types.ts, .constants.ts, index.ts)
├── constants/      # Shared/global app, API, route, storage, and theme constants
├── containers/     # Mounted layout/page containers (<name>/ with .container.tsx, .styles.ts, .constants.ts, index.ts)
├── hooks/          # Typed Redux hooks (useAppDispatch, useAppSelector) and shared form/utility hooks
├── routes/         # React Router v7 route definitions and unified RouteGuard
├── services/       # RTK Query baseApi setup and API tags
├── slices/         # Feature Redux slices (auth, restaurants, cart, orders, coupons, ui)
├── store/          # Redux store configuration and redux-persist setup
├── theme/          # MUI theme setup, foundations (palette, typography, breakpoints, mixins), and component overrides
├── utils/          # Shared utility functions
└── index.tsx       # Application entry point
```

- **Styling:** Uses MUI `styled` components in `*.styles.ts` files (no inline `sx` props in feature components).
- **Constants:** Global constants belong in `constants/`; component-specific text and configuration stay in the component or container folder.
- **Responsive Breakpoints:** `xs: 0`, `sm: 480`, `md: 1024`, `lg: 1440`, `xl: 1920`.
- **Path Aliases:** Configured in `tsconfig.paths.json`, mapping `@assets/*`, `@components`, `@constants`, `@containers`, `@hooks`, `@routes`, `@services`, `@slices`, `@store`, `@theme`, and `@utils` into `src/`.
- **Implementation Status:** App shell (`Header`, `MainLayout`, `Toast`), unified `RouteGuard`, Sign Up / Login authentication, persisted Redux store, RTK Query `baseApi`, and `json-server` mock API setup are implemented. Page views outside auth currently render route placeholders.
- **Commit Convention:** `[<INITIALS>_A<num>_<2-digit>]: <Message>` (enforced by `.husky/commit-msg`).

## Routes

| Route              | Access                  | Current UI                          |
| ------------------ | ----------------------- | ----------------------------------- |
| `/auth`            | Guest only              | Sign Up / Login authentication page |
| `/restaurants`     | Authenticated           | Restaurant discovery shell          |
| `/restaurants/:id` | Authenticated           | Restaurant details shell            |
| `/cart`            | Customer only           | Cart and checkout shell             |
| `/orders`          | Authenticated           | Orders portal shell                 |
| `/coupons`         | Restaurant Partner only | Coupon management shell             |

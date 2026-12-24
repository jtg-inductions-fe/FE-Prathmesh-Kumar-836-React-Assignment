# ZestPlate — Food Delivery Platform UI

A unified food-delivery web platform built with React, TypeScript, and Material UI 6 that adapts its interface and permissions for **Customer** and **Restaurant Partner** roles.

## Tech Stack

- **Frontend:** React 19, TypeScript 5.7
- **UI & Styling:** Material UI 6 (`@mui/material`, `@mui/icons-material`, `@emotion/styled`)
- **Routing:** React Router v7 (`react-router`)
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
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

3. **Run the development server**

    ```bash
    yarn dev
    ```

    > To customize the port, create a `.env` file at the project root using `.env.template` as a reference and set `PORT=<New Port>`.

### Available Scripts

| Command            | Description                                                    |
| ------------------ | -------------------------------------------------------------- |
| `yarn dev`         | Start Vite development server                                  |
| `yarn build`       | Type-check (`tsc -b`) and build production bundle into `dist/` |
| `yarn build:dev`   | Type-check and build development bundle into `dist/`           |
| `yarn preview`     | Preview the production build locally                           |
| `yarn lint`        | Run ESLint checks                                              |
| `yarn lint:fix`    | Run ESLint with auto-fix                                       |
| `yarn prettier`    | Format codebase with Prettier                                  |
| `yarn pre-commit`  | Run `lint-staged` checks                                       |
| `yarn postinstall` | Reinstall Husky Git hooks if needed                            |

## Project Structure & Conventions

```text
src/
├── assets/         # Static fonts and media
├── components/     # Reusable UI components (<name>/ with .component.tsx, .styles.ts, .types.ts, index.ts)
├── constants/      # Shared/global app, API, route, and theme constants
├── containers/     # Mounted page/shell containers (<name>/ with .container.tsx, .styles.ts, .types.ts, .constant.ts, index.ts)
├── hooks/          # Global custom React hooks (store hooks, form hooks, debouncer)
├── mocks/          # Static mock data directory
├── routes/         # React Router v7 route definitions and role-based guards (`RouteGuard`)
├── services/       # RTK Query baseApi and endpoint definitions
├── slices/         # Redux Toolkit slices, validation schemas, types, and feature helpers
├── store/          # Redux Toolkit store setup, root reducer, persistence config, and types
├── theme/          # MUI theme setup, foundations (palette, typography, breakpoints, mixins), and component overrides
├── utils/          # Shared utility functions
└── index.tsx       # Application entry point
```

- **Styling:** Uses MUI `styled` components in `*.styles.ts` files (`sx` limited to at most one styling property).
- **Constants:** Global constants belong in `constants/`; component-specific text and configuration stay in the component folder.
- **Responsive Breakpoints:** `xs: 0`, `sm: 480`, `md: 1024`, `lg: 1440`, `xl: 1920`.
- **Path Aliases:** Configured in `tsconfig.paths.json`, with paths mapped into `src/`. Available aliases include `@assets/*`, `@components`, `@constants`, `@containers`, `@hooks`, `@mocks`, `@routes`, `@services`, `@slices`, `@store`, `@theme`, and `@utils`.
- **Implementation Status:** Route shells, role-based guards, mock Redux state, and the application shell are implemented. Page-specific functionality is still in placeholder state.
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

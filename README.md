# clerk-react (Vite + Clerk)

Sibling demo for the [Rails Billetto app](../external-api-integration/README.md).

**Single sign-in with Rails (dev):** run Rails with **`RAILS_RELATIVE_URL_ROOT=/billetto`**, start **`npm run dev`**, sign in on **`http://localhost:5173`**, then open **`/billetto`** — same Clerk session for Like/Dislike. See Rails README **Single sign-in (implemented)** and repo **`Procfile.dev`**.

If you open Rails only at **`http://localhost:3000`** (no proxy), that is a **different origin** than port 5173; sign in again there or use the unified flow above.

**Sign out:** Signing out in **this React app** does **not** log you out on **`http://localhost:3000`** — another origin with its own Clerk cookies. Use **Sign out** in the Rails nav as well (or clear site data for both), or use **only** **`http://localhost:5173/billetto`** so one origin shares sign-in and sign-out.

**Clerk Dashboard (paths, redirects, keys):** [../external-api-integration/docs/CLERK_DASHBOARD.md](../external-api-integration/docs/CLERK_DASHBOARD.md)

**Environment:** Copy **`.env.example`** → **`.env`** for local Clerk keys. **`.env` / `.env.*` are gitignored** (keep only templates committed).

---

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

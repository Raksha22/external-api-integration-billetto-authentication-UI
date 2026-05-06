import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/** Must match Rails `RAILS_RELATIVE_URL_ROOT` when using unified Clerk origin (see README). */
const RAILS_MOUNT = (process.env.VITE_RAILS_MOUNT ?? '/billetto').replace(/\/$/, '') || '/billetto'
const RAILS_BACKEND = process.env.VITE_RAILS_BACKEND ?? 'http://127.0.0.1:3000'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Same browser origin as React (localhost:5173): Clerk cookies apply to Rails behind this path.
      [RAILS_MOUNT]: {
        target: RAILS_BACKEND,
        changeOrigin: false,
        rewrite: (path) => {
          const stripped = path.slice(RAILS_MOUNT.length)
          return stripped === '' ? '/' : stripped
        },
      },
    },
  },
})

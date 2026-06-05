import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerenderOg from './scripts/prerenderOg.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), prerenderOg()],
})

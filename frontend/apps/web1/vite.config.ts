import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

const appDir = path.dirname(fileURLToPath(import.meta.url))
const frontendRoot = path.resolve(appDir, '../..')

export default defineConfig(({ mode }) => {
  const env = {
    ...loadEnv(mode, frontendRoot, ''),
    ...loadEnv(mode, appDir, ''),
  }

  for (const [key, value] of Object.entries(env)) {
    process.env[key] = value
  }

  return {
    plugins: [react(), tailwindcss()],
    envDir: appDir,
    server: {
      port: 5175,
      strictPort: true,
    },
    preview: {
      port: 5175,
      strictPort: true,
    },
  }
})

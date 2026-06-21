import path from 'path'
import { fileURLToPath } from 'url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const dir = path.dirname(fileURLToPath(import.meta.url))
const envDir = path.resolve(dir, '..')

function requireEnv(env, key) {
  const value = process.env[key] || env[key]
  if (!value) {
    throw new Error(`Missing ${key} in the project .env file`)
  }
  return value
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, envDir, '')
  const backendPort = requireEnv(env, 'BACKEND_PORT')
  const frontendPort =
    process.env.FRONTEND_CONTAINER_PORT ||
    env.FRONTEND_CONTAINER_PORT ||
    requireEnv(env, 'FRONTEND_PORT')
  const proxyTarget =
    process.env.API_PROXY_TARGET || `http://localhost:${backendPort}`

  return {
    envDir,
    plugins: [react()],
    server: {
      host: '0.0.0.0',
      port: Number(frontendPort),
      proxy: {
        '/api': {
          target: proxyTarget,
          changeOrigin: true,
        },
      },
    },
  }
})

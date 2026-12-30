import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createHandler } from './src/data/api.js'

const portfolioApi = () => ({
  name: 'portfolio-api',
  configureServer(server) {
    server.middlewares.use('/api', createHandler())
  },
  configurePreviewServer(server) {
    server.middlewares.use('/api', createHandler())
  },
})

export default defineConfig({
  plugins: [react(), portfolioApi()],
  server: {
    port: 3000,
  },
})

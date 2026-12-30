import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createHandler } from './src/data/api.js'
import { localizedPages } from './vite.localized-pages.js'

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
  plugins: [react(), portfolioApi(), localizedPages()],
  server: {
    port: 3000,
  },
})

import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const port = Number(env.VITE_PORT || env.PORT || 4173)

  return {
    plugins: [react()],
    server: {
      host: true,
      port,
      strictPort: false,
      allowedHosts: true,
      headers: {
        'Cross-Origin-Embedder-Policy': 'credentialless',
        'Cross-Origin-Resource-Policy': 'cross-origin'
      }
    },
    preview: {
      host: true,
      port
    },
    optimizeDeps: {
      include: ['leaflet', 'react-leaflet', 'recharts', 'framer-motion', 'axios']
    }
  }
})

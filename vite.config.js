import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        // Separa librerías grandes del código de Mochi: el navegador las guarda aparte
        // y una actualización de la app no obliga a recargar Firebase/React.
        manualChunks(id) {
          if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) return 'firebase'
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react'
          if (id.includes('node_modules/@capacitor')) return 'capacitor'
        },
      },
    },
  },
  server: {
    host: true,
  }
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // El CORS del backend solo acepta http://localhost:5173. Si el puerto está ocupado,
    // es mejor que Vite avise y no que use otro.
    port: 5173,
    strictPort: true,
    // Desde el celular, los pedidos a /api llegan a Vite y él los reenvía al backend.
    proxy: {
      '/api': 'http://localhost:5261',
    },
  },
  // El CORS del backend también vale para npm run preview. Usa el mismo proxy.
  preview: { port: 5173, strictPort: true },
})

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      }
    }
  },
  // Opcional: si quieres usar la variable de entorno para el proxy
  // target: process.env.VITE_API_BASE_URL || 'http://localhost:8080'
});
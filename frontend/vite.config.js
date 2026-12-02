import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El cliente se sirve en el puerto 5173 (el que la API autoriza con CORS)
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true }
});

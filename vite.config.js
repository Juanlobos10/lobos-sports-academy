import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // El binario nativo de lightningcss no resuelve correctamente en este
    // entorno (Windows ARM64) dentro del minificador de CSS de Vite/rolldown.
    // Se desactiva la minificación de CSS para evitar el error; el resto del
    // build (JS) se minifica normalmente.
    cssMinify: false,
  },
})

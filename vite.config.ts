import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Dos páginas: el portafolio y la demo del CRM, que no carga ni GSAP ni el motor del sitio.
  build: { rolldownOptions: { input: ['index.html', 'demo/crm/index.html'] } },
})

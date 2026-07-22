import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// ⚠️ IMPORTANTE para GitHub Pages:
// Cambia 'plan-alimenticio' por el nombre EXACTO de tu repositorio de GitHub.
// Ejemplo: si tu repo es https://github.com/tuusuario/mi-menu,
// entonces base debe ser '/mi-menu/'
export default defineConfig({
  plugins: [react()],
  base: '/plan-alimenticio/',
});

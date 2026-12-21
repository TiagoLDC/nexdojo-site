import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Porta 3008: 3000-3002 e 3005 já são usadas por outros projetos nesta máquina.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 3008, strictPort: true },
  preview: { port: 3008 },
});

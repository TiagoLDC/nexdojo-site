import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Páginas além da inicial. Em produção o nginx serve /privacidade -> privacidade.html
// (try_files $uri.html); este plugin faz o mesmo no servidor de desenvolvimento.
const PAGES = ['privacidade'];

const cleanUrls = (): Plugin => ({
  name: 'clean-urls',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const path = req.url?.split('?')[0].replace(/\/$/, '');
      if (path && PAGES.includes(path.slice(1))) req.url = `${path}.html`;
      next();
    });
  },
});

// Porta 3008: 3000-3002 e 3005 já são usadas por outros projetos nesta máquina.
export default defineConfig({
  plugins: [react(), tailwindcss(), cleanUrls()],
  server: { port: 3008, strictPort: true },
  preview: { port: 3008 },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        ...Object.fromEntries(PAGES.map((p) => [p, resolve(__dirname, `${p}.html`)])),
      },
    },
  },
});

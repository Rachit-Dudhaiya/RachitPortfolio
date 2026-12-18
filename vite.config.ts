import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

function localVercelApiPlugin(): Plugin {
  return {
    name: 'local-vercel-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      for (const [k, v] of Object.entries(env)) {
        if (!(k in process.env)) {
          process.env[k] = v;
        }
      }

      server.middlewares.use(async (req, res, next) => {
        const urlPath = (req.url || '').split('?')[0];
        let modulePath: string | null = null;

        if (urlPath === '/api/auth/login') modulePath = '/api/auth/login.ts';
        else if (urlPath === '/api/auth/logout') modulePath = '/api/auth/logout.ts';
        else if (urlPath === '/api/auth/session') modulePath = '/api/auth/session.ts';
        else if (urlPath === '/api/projects') modulePath = '/api/projects.ts';
        else if (urlPath === '/api/contact') modulePath = '/api/contact.ts';

        if (!modulePath) {
          next();
          return;
        }

        try {
          const mod = await server.ssrLoadModule(modulePath);
          await mod.default(req, res);
        } catch (err) {
          console.error('Local API error:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Internal dev API error' }));
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), localVercelApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
});

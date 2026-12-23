import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { processChatRequest, processContactSubmission } from './api/_handlers.mjs';

function readJsonBody(req: any): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function localApiPlugin(): Plugin {
  const attach = (middlewares: any) => {
    middlewares.use(async (req: any, res: any, next: () => void) => {
      const url = (req.url || '').split('?')[0];
      if (url !== '/api/contact' && url !== '/api/chat') {
        next();
        return;
      }

      if (req.method !== 'POST') {
        res.statusCode = 405;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
        return;
      }

      try {
        const body = await readJsonBody(req);
        const result =
          url === '/api/contact'
            ? await processContactSubmission(body)
            : await processChatRequest(body);
        res.statusCode = result.status;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(result.body));
      } catch {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ ok: false, error: 'Invalid JSON payload' }));
      }
    });
  };

  return {
    name: 'space-program-local-api',
    configureServer(server) {
      attach(server.middlewares);
    },
    configurePreviewServer(server) {
      attach(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), localApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});

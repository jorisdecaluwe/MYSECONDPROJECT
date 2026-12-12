import { defineConfig } from 'vite';
import { fetchQuotes } from './server/quotes.js';

function liveQuotes() {
  const handle = async (req, res, next) => {
    const path = req.url?.split('?')[0];
    if (path !== '/api/quotes') return next();
    try {
      const body = await fetchQuotes();
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Cache-Control', 'no-store');
      res.end(JSON.stringify(body));
    } catch {
      res.statusCode = 502;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Quote feed unavailable' }));
    }
  };
  return {
    name: 'live-quotes',
    configureServer(server) {
      server.middlewares.use(handle);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handle);
    },
  };
}

export default defineConfig({
  base: process.env.GITHUB_PAGES === "true" ? "/MYSECONDPROJECT/" : "/",
  plugins: [liveQuotes()],
  server: { port: 5174 },
  preview: { port: 4174 },
});

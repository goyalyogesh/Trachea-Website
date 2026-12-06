// Production server: static files first, then React Router renders the pages.
import { createRequestHandler } from '@react-router/express';
import compression from 'compression';
import express from 'express';
import { fileURLToPath } from 'node:url';
import * as build from './build/server/index.js';

process.env.NODE_ENV ??= 'production';

const client = fileURLToPath(new URL('./build/client', import.meta.url));
const app = express();

app.disable('x-powered-by');
app.use((req, res, next) => {
  // One address per page: send www to the bare domain so search engines see a single site.
  const host = req.headers.host ?? '';
  if (host === 'www.tracheainc.com') return res.redirect(301, `https://tracheainc.com${req.originalUrl}`);
  res.set({
    'Strict-Transport-Security': 'max-age=31536000',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  });
  next();
});
app.use(compression());
app.use('/assets', express.static(`${client}/assets`, { immutable: true, maxAge: '1y' }));
app.use('/images', express.static(`${client}/images`, { maxAge: '30d' }));
app.use(express.static(client, { maxAge: '1h' }));
app.use(createRequestHandler({ build, mode: process.env.NODE_ENV }));

app.listen(process.env.PORT ?? 3000);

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
app.use(compression());
app.use('/assets', express.static(`${client}/assets`, { immutable: true, maxAge: '1y' }));
app.use(express.static(client, { maxAge: '1h' }));
app.use(createRequestHandler({ build, mode: process.env.NODE_ENV }));

app.listen(process.env.PORT ?? 3000);

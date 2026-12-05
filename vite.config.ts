import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
	server: { port: 3000 },
	resolve: { alias: { '@': path.resolve(root, './src') } },
	plugins: [reactRouter()],
});

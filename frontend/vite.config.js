import { defineConfig } from 'vite';
import deployment from './vercel.json' with { type: 'json' };

const siteHeaders = deployment.headers.find(rule => rule.source === '/(.*)').headers;

export default defineConfig({
    build: { outDir: 'build', sourcemap: false },
    server: { host: '127.0.0.1' },
    preview: {
        host: '127.0.0.1',
        headers: Object.fromEntries(siteHeaders.map(({ key, value }) => [key, value])),
    },
});

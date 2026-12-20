import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

// Compile the same components used by the client, without a listening server.
const vite = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
});
try {
    const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
    const { contact, jobs } = await vite.ssrLoadModule('/src/profile.ts');
    const html = await readFile('build/index.html', 'utf8');
    const url = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    const root = '<div id="root"></div>';
    if (!url || !html.includes(root)) throw new Error('Missing canonical URL or root');
    const profile = {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url,
        mainEntity: {
            '@type': 'Person',
            name: 'Sakthivel Palanisamy',
            url,
            sameAs: [contact.linkedin],
            jobTitle: jobs[0].role,
            worksFor: { '@type': 'Organization', name: jobs[0].employer },
            workLocation: { '@type': 'City', name: jobs[0].city },
            alumniOf: { '@type': 'CollegeOrUniversity', name: 'V.S.B. Engineering College, Karur' },
            knowsAbout: ['DevSecOps', 'Kubernetes security', 'Public key infrastructure (PKI)', 'Microsoft Azure', 'AWS', 'Istio', 'Open Policy Agent', 'CI/CD', 'Vulnerability management', 'GitOps'],
        },
    };
    const data = JSON.stringify(profile).replaceAll('<', '\\u003c');
    const content = renderToString(createElement(App));
    await writeFile('build/index.html', html
        .replace('</head>', () => '  <script type="application/ld+json">' + data + '</script>\n</head>')
        .replace(root, () => '<div id="root">' + content + '</div>'));
} finally {
    await vite.close();
}

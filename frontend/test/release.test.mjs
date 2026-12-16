import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
function headersFor(source) {
    const rule = config.headers.find(item => item.source === source);
    return Object.fromEntries(rule.headers.map(({ key, value }) => [key.toLowerCase(), value]));
}

test('Vercel enforces local assets and prevents framing', () => {
    const headers = headersFor('/(.*)');
    assert.equal(headers['x-content-type-options'], 'nosniff');
    assert.equal(headers['x-frame-options'], 'DENY');
    assert.equal(headers['referrer-policy'], 'no-referrer');
    for (const feature of ['camera', 'geolocation', 'microphone']) {
        assert.ok(headers['permissions-policy'].includes(feature + '=()'));
    }
    const rules = headers['content-security-policy'].split(';').map(part => part.trim());
    for (const directive of ['default-src', 'frame-ancestors', 'object-src', 'base-uri', 'form-action']) {
        assert.ok(rules.includes(directive + " 'none'"));
    }
    for (const directive of ['script-src', 'style-src', 'img-src', 'font-src']) {
        assert.ok(rules.includes(directive + " 'self'"));
    }
});

test('production HTML uses external local assets and omits source maps', () => {
    const dir = config.outputDirectory;
    const html = readFileSync(dir + '/index.html', 'utf8');
    assert.doesNotMatch(html, /<style\b|\sstyle=|\son\w+=/i);
    const scripts = html.match(/<script\b[^>]*>/gi) ?? [];
    assert.ok(scripts.length);
    assert.ok(scripts.some(tag => tag.includes('type="module"')));
    for (const tag of scripts) {
        if (tag === '<script type="application/ld+json">') continue;
        assert.match(tag, /src="\/assets\/[\w-]+\.js"/);
    }
    assert.ok(!readdirSync(dir, { recursive: true }).some(file => file.endsWith('.map')));
});

test('public résumé matches the release, retains email and has no telephone link', () => {
    const pdf = readFileSync(config.outputDirectory + '/resume.pdf');
    assert.deepEqual(pdf, readFileSync('public/resume.pdf'));
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
    assert.ok(pdf.includes('mailto:'));
    assert.ok(!pdf.includes('tel:'));
    const headers = headersFor('/resume.pdf');
    assert.match(headers['x-robots-tag'], /noindex/);
    assert.match(headers['cache-control'], /no-store/);
});

test('crawlers receive full portfolio HTML and a matching public profile', () => {
    const read = file => readFileSync(config.outputDirectory + '/' + file, 'utf8');
    const html = read('index.html');
    const url = 'https://sakthivel-palanisamy.vercel.app/';
    assert.ok(html.includes('rel="canonical" href="' + url + '"'));
    assert.doesNotMatch(html, /noindex|tel:/i);
    assert.equal(html.match(/<h1\b/g)?.length, 1);
    for (const id of ['about', 'work', 'experience', 'skills', 'background', 'contact']) {
        assert.ok(html.includes('id="' + id + '"'));
    }
    const entries = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)];
    assert.equal(entries.length, 1);
    const data = JSON.parse(entries[0][1]);
    assert.equal(data['@type'], 'ProfilePage');
    assert.equal(data.url, url);
    assert.equal(data.mainEntity['@type'], 'Person');
    assert.equal(data.mainEntity.name, 'Sakthivel Palanisamy');
    assert.equal(data.mainEntity.telephone, undefined);
    const body = html.split('<body>')[1];
    assert.ok(body.includes(data.mainEntity.worksFor.name));
    assert.ok(body.includes(data.mainEntity.sameAs[0]));
    assert.ok(read('robots.txt').includes('Sitemap: ' + url + 'sitemap.xml'));
    assert.match(read('robots.txt'), /^Allow: \/$/m);
    const sitemap = read('sitemap.xml');
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'));
    assert.doesNotMatch(sitemap, /resume\.pdf/);
});

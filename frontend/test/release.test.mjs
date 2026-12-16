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
    for (const tag of scripts) assert.match(tag, /src="\/assets\/[\w-]+\.js"/);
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

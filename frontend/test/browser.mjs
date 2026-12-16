// Run from the repository root after building. Use the local Chrome installation.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

const server = await preview({ root: 'frontend', preview: { port: 0 } });
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch({ channel: 'chrome' });
try {
    const staticPage = await browser.newPage({ javaScriptEnabled: false, reducedMotion: 'reduce' });
    await staticPage.goto(url);
    assert.ok(await staticPage.locator('#name').isVisible());
    assert.ok(await staticPage.locator('#work details').count() > 0);
    assert.ok(await staticPage.locator('#experience').isVisible());
    assert.equal(await staticPage.locator('a[download]').getAttribute('href'), '/resume.pdf');
    await staticPage.close();

    for (const width of [390, 1440]) {
        const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        page.on('request', request => {
            if (['fetch', 'xhr', 'eventsource'].includes(request.resourceType())) {
                errors.push('Unexpected API request to ' + request.url());
            }
        });
        page.on('console', message => {
            if (message.type() === 'error') errors.push(message.text());
        });
        page.on('response', response => {
            if (!response.ok()) errors.push(response.url());
        });
        const response = await page.goto(url);
        assert.ok(response.headers()['content-security-policy']);
        await page.locator('#name').waitFor();
        await page.evaluate(() => document.fonts.ready);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
            [...document.images].every(image => image.naturalWidth > 0)));
        const download = page.waitForEvent('download');
        await page.locator('a[download]').click();
        assert.deepEqual(await readFile(await (await download).path()), await readFile('frontend/public/resume.pdf'));
        const menu = page.locator('button.menu');
        if (await menu.isVisible()) {
            await menu.click();
            await page.keyboard.press('Escape');
            assert.equal(await menu.getAttribute('aria-expanded'), 'false');
            await menu.click();
        }
        await page.locator('nav a[href="#work"]').click();
        await page.waitForURL('**/#work');
        const projects = page.locator('details');
        assert.ok(await projects.count());
        for (const project of await projects.all()) {
            const trigger = project.locator('summary');
            await trigger.click();
            assert.ok(await project.locator('.project-body').isVisible());
            await trigger.click();
        }
        await page.locator('footer a[href="#about"]').click();
        await page.waitForURL('**/#about');
        assert.deepEqual(errors, []);
        console.log('Navigation, projects, artwork and résumé passed at ' + width + 'px');
        await page.close();
    }
} finally {
    await browser.close();
    await server.close();
}

const test = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { randomBytes } = require('node:crypto');
const { createApp } = require('../dist/app');

async function api(t, token) {
    const server = createApp(token).listen(0, '127.0.0.1');
    await once(server, 'listening');
    t.after(() => server.close());
    const url = 'http://127.0.0.1:' + server.address().port + '/api/portfolio';
    return {
        list: () => fetch(url),
        add: (body, key, type = 'application/json') => fetch(url + '/projects', {
            method: 'POST', body,
            headers: { 'content-type': type, ...(key && { authorization: 'Bearer ' + key }) },
        }),
    };
}

const data = { title: 'Test', description: 'Sample project', technologies: ['TypeScript'] };
const example = JSON.stringify(data);

test('write access is disabled by default and with a weak setting', async t => {
    for (const token of [undefined, '', 'short']) {
        const client = await api(t, token);
        assert.equal((await client.add(example, token)).status, 404);
        const response = await client.list();
        assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
        assert.equal(response.headers.get('x-powered-by'), null);
        assert.deepEqual(await response.json(), []);
    }
});

test('only authorized, valid projects are stored', async t => {
    const token = randomBytes(32).toString('hex');
    const client = await api(t, token);
    assert.equal((await client.add(example)).status, 401);
    assert.equal((await client.add(example, randomBytes(32).toString('hex'))).status, 401);
    assert.equal((await client.add(example, token, 'text/plain')).status, 415);
    assert.equal((await client.add('"'.repeat(17000), token)).status, 413);
    for (const body of ['{', '[]', '{}', ...[
        { title: ' ' }, { id: 5 }, { description: 'x'.repeat(4001) },
        { technologies: [42] }, { extra: true },
    ].map(change => JSON.stringify({ ...data, ...change }))]) {
        const rejected = await client.add(body, token);
        assert.equal(rejected.status, 400);
        assert.deepEqual(Object.keys(await rejected.json()), ['message']);
    }
    assert.deepEqual(await (await client.list()).json(), []);
    const response = await client.add(example, token);
    assert.equal(response.status, 201);
    const project = await response.json();
    assert.ok(project.id);
    assert.deepEqual(project, { ...data, id: project.id });
    assert.equal((await client.add(JSON.stringify(project), token)).status, 409);
    assert.deepEqual(await (await client.list()).json(), [project]);
});

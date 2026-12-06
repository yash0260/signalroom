const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const port = 3127;
const root = path.join(__dirname, '..');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'signalroom-test-'));
let server;

before(async () => {
  server = spawn(process.execPath, ['server.js'], {
    cwd: root,
    env: {
      ...process.env,
      PORT: String(port),
      SIGNALROOM_DB: path.join(temp, 'db.json'),
      SIGNALROOM_OUTBOX: path.join(temp, 'outbox.json'),
      JWT_SECRET: 'test-secret'
    }
  });
  await new Promise(resolve => setTimeout(resolve, 1200));
});

after(() => {
  server.kill();
  fs.rmSync(temp, { recursive: true, force: true });
});

async function request(route, options = {}) {
  const response = await fetch('http://localhost:' + port + route, options);
  return { status: response.status, body: await response.json() };
}

test('demo workspace is authenticated and has sourced founders', async () => {
  const demo = await request('/api/auth/demo', { method: 'POST' });
  assert.equal(demo.status, 200);
  assert.equal(demo.body.user.verified, true);

  const workspace = await request('/api/workspace', {
    headers: { Authorization: 'Bearer ' + demo.body.token }
  });
  assert.equal(workspace.status, 200);
  assert.ok(workspace.body.founders.length >= 20);
  assert.ok(workspace.body.founders[0].scoreBreakdown.length === 5);
});

test('workspace rejects an anonymous request', async () => {
  const response = await request('/api/workspace');
  assert.equal(response.status, 401);
});

test('drafts are self-tests addressed only to the signed-in user', async () => {
  const demo = await request('/api/auth/demo', { method: 'POST' });
  const headers = {
    Authorization: 'Bearer ' + demo.body.token,
    'Content-Type': 'application/json'
  };
  const workspace = await request('/api/workspace', { headers });
  const draft = await request('/api/drafts', {
    method: 'POST',
    headers,
    body: JSON.stringify({ founderId: workspace.body.founders[0].id })
  });
  assert.equal(draft.status, 200);
  assert.equal(draft.body.draft.to, demo.body.user.email);
  assert.equal(draft.body.draft.testOnly, true);
});

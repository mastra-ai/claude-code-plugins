import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = new URL('./plugins/mastra-knowledge/', import.meta.url);
const read = path => JSON.parse(readFileSync(new URL(path, root)));

test('both hooks share one server without static headers that disable OAuth', () => {
  for (const groups of Object.values(read('hooks/hooks.json').hooks)) {
    assert.equal(groups[0].hooks[0].server, 'plugin:mastra-knowledge:knowledge');
  }
  assert.deepEqual(read('.mcp.json').knowledge, {
    type: 'http', url: '${user_config.knowledge_mcp_url}', headersHelper: 'node "${CLAUDE_PLUGIN_ROOT}/headers.cjs"',
  });
  assert.deepEqual(Object.keys(read('.claude-plugin/plugin.json').userConfig), ['knowledge_mcp_url']);
});

test('only explicit file connections use the private file for this origin and agent', t => {
  const home = mkdtempSync(join(tmpdir(), 'knowledge-'));
  t.after(() => rmSync(home, { recursive: true }));
  const dir = join(home, '.mastra/knowledge/https%3A%2F%2Fknowledge.example.test');
  mkdirSync(dir, { recursive: true });
  const url = 'https://knowledge.example.test/v1/knowledge/mcp?agent=';
  const headers = target => JSON.parse(execFileSync(process.execPath, [fileURLToPath(new URL('headers.cjs', root))], {
    env: { HOME: home, CLAUDE_CODE_MCP_SERVER_URL: target }, encoding: 'utf8',
  }));
  const missing = { Authorization: 'Bearer token-file-missing' };
  for (const agent of ['billing', 'support']) {
    const file = join(dir, agent + '.token');
    const target = url + agent + '&tokenFile=1';
    assert.deepEqual(headers(target), missing);
    writeFileSync(file, '', { mode: 0o600 });
    assert.deepEqual(headers(target), missing);
    writeFileSync(file, 'mkt_' + agent);
    assert.deepEqual(headers(target), { Authorization: 'Bearer mkt_' + agent });
    assert.deepEqual(headers(url + agent), {});
    assert.deepEqual(headers(target.replace('example.test', 'example.test.invalid')), missing);
    chmodSync(file, 0o644);
    assert.deepEqual(headers(target), missing);
  }
  assert.deepEqual(headers(url + '../support&tokenFile=1'), missing);
});

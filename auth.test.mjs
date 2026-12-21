import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('./plugins/mastra-knowledge/', import.meta.url);
const read = path => JSON.parse(readFileSync(new URL(path, root)));

test('both hooks use the server with the runtime authorization reference', () => {
  for (const groups of Object.values(read('hooks/hooks.json').hooks)) {
    assert.equal(groups[0].hooks[0].server, 'plugin:mastra-knowledge:knowledge');
  }
  assert.deepEqual(read('.mcp.json').knowledge, {
    type: 'http',
    url: '${user_config.knowledge_mcp_url}',
    headers: { Authorization: '${user_config.knowledge_authorization}' },
  });
});

test('OAuth installs need no authorization configuration', () => {
  const { knowledge_authorization } = read('.claude-plugin/plugin.json').userConfig;
  assert.equal(knowledge_authorization.default, '');
  assert.notEqual(knowledge_authorization.required, true);
});

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./plugins/mastra-knowledge/', import.meta.url));
const { knowledge } = JSON.parse(readFileSync(root + '.mcp.json'));
const url = 'https://knowledge-api.mastra.ai/v1/knowledge/mcp?agent=help.bot-1';
const tokenUrl = `${url}&auth=app-token`;
function headers(serverUrl, token = 'mkt_fixture') {
  assert.equal(knowledge.headersHelper, 'node "${CLAUDE_PLUGIN_ROOT}/headers.cjs"');
  return JSON.parse(execFileSync(process.execPath, [root + 'headers.cjs'], {
    env: { CLAUDE_CODE_MCP_SERVER_URL: serverUrl, KNOWLEDGE_HELP_BOT_1_TOKEN: token },
  }));
}

test('both hooks use the server that resolves the app token at runtime', () => {
  const { hooks } = JSON.parse(readFileSync(root + 'hooks/hooks.json'));
  for (const groups of Object.values(hooks)) {
    assert.equal(groups[0].hooks[0].server, 'plugin:mastra-knowledge:knowledge');
  }
  assert.deepEqual(headers(tokenUrl), { Authorization: 'Bearer mkt_fixture' });
});

test('OAuth never uses a token from the environment', () => {
  assert.deepEqual(headers(url), {});
  assert.deepEqual(headers(`${url}&project=one`), {});
});

test('never forwards a token to another host or sends a blank bearer', () => {
  assert.deepEqual(headers(tokenUrl.replace('mastra.ai', 'mastra.ai.example.org')), {});
  assert.deepEqual(headers(tokenUrl, ''), {});
});

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const { hooks } = JSON.parse(readFileSync(new URL('./plugins/mastra-knowledge/hooks/hooks.json', import.meta.url)));
for (const event of ['UserPromptSubmit', 'SessionStart']) {
  test(`${event} sends only session and event metadata`, () => {
    assert.equal(hooks[event].length, 1);
    const [group] = hooks[event];
    if (event === 'SessionStart') assert.equal(group.matcher, 'startup|clear|compact');
    assert.equal(group.hooks.length, 1);
    const [hook] = group.hooks;
    assert.equal(hook.tool, 'knowledge_context');
    assert.deepEqual(hook.input, { sessionId: '${session_id}', hookEvent: '${hook_event_name}' });
  });
}

# Mastra Claude Code plugins

Claude Code plugins from [Mastra](https://mastra.ai). This repo is a Claude Code plugin marketplace named `mastra`.

| Plugin | What it does |
|---|---|
| [`mastra-knowledge`](plugins/mastra-knowledge) | Adds the Mastra Knowledge an agent should see to each prompt. |

## mastra-knowledge

The plugin connects Claude Code to a Mastra Knowledge instance as one **agent scope**, for example `agent:support`. Claude Code then reads and writes only what that agent may.

### What each prompt gets

A hook runs before each prompt reaches Claude, and adds this to it:

- **First prompt of a session:** the agent's pinned pages.
- **Every prompt:** up to 3 pages that match at least two of the prompt's key words, within about 1,500 tokens.
- **After `/clear` or compaction:** the pinned pages again.
- **Nothing**, when no page matches and the pins were already sent.

The hook only reads. Claude can still use the server's `knowledge_*` tools to read more. It can also write, if your role allows it.

The prompt text goes to your Knowledge server to find matching pages. It goes nowhere else.

### Install

1. In Claude Code, add the marketplace:

   ```
   /plugin marketplace add mastra-ai/claude-code-plugins
   ```

2. Install the plugin:

   ```
   /plugin install mastra-knowledge@mastra
   ```

3. When Claude Code asks for **Agent Knowledge MCP URL**, paste the URL from step 4 below. To change it later, run `/plugin` and configure `mastra-knowledge`.

From a terminal, you can do both steps in one command:

```
claude plugin install mastra-knowledge --marketplace mastra-ai/claude-code-plugins \
  --config knowledge_mcp_url='https://<knowledge host>/v1/knowledge/mcp?agent=<name>'
```

### Get the MCP URL

4. In Mastra Knowledge, open **Connect an agent** and pick the agent.
5. Copy its MCP URL. It has this form:

   ```
   https://<knowledge host>/v1/knowledge/mcp?agent=<name>
   ```

   `<name>` is the agent, for example `support` for `agent:support`. The agent must be declared on the Knowledge instance.

### Sign in

6. In Claude Code, run `/mcp`.
7. Pick `plugin:mastra-knowledge:knowledge` and choose **Authenticate**.
8. Sign in with your Mastra account in the browser tab that opens.

You must be a member of the organization that owns the Knowledge instance. Until you sign in, prompts work but get no Knowledge. The hook does not start a sign-in.

### Notes

- At launch, Claude Code runs no MCP hook. Pins arrive with the first prompt, not before it.
- An edit to a page reaches the next prompt that matches the page. An edit to a pinned page reaches Claude after `/clear`, compaction or a new session.
- If the server can't be reached, the prompt goes through without Knowledge.

## License

[Apache License 2.0](LICENSE)

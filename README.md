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

The prompt text goes to your Knowledge server to find matching pages.

### Choose an agent ID and get the MCP URL

Claude Code runs your agent, not Mastra. You give the connection a name, such as `support`, and grant `agent:support` access to specific scopes. For example, let it read support guides and write to a notes scope. Connections with the same ID share those grants. Your own account can further limit access.

1. In Platform, open your Knowledge instance and select **Connect an agent → MCP**.
2. Select or enter an **Agent ID**. Review **Read-only scopes** and **Read and write scopes**. If you need changes, ask an organization admin to update the scopes and select **Save grants**.
3. Choose **OAuth** and **Claude Code**. Copy the MCP URL from the setup command, including `?agent=support` for this example. Don't add a separate MCP server; the plugin registers one.

### Install

This repo is private for now. Only people with read access to `mastra-ai/claude-code-plugins` on GitHub can install from it, because Claude Code fetches it with your own git credentials.

Replace the example URL with the URL you copied. Run these commands in a terminal:

```
claude plugin marketplace add mastra-ai/claude-code-plugins
claude plugin install mastra-knowledge@mastra \
  --config knowledge_mcp_url='https://knowledge-api.mastra.ai/v1/knowledge/mcp?agent=support'
```

To change the URL later, run `/plugin` in Claude Code and configure `mastra-knowledge`.

### Sign in

1. Start a new Claude Code session and run `/mcp`.
2. Pick `plugin:mastra-knowledge:knowledge` and choose **Authenticate**.
3. Sign in with your Mastra account in the browser tab that opens.

You must be a member of the organization that owns the Knowledge instance. Until you sign in, prompts work but get no Knowledge. The hook does not start a sign-in.

### Notes

- At launch, Claude Code runs no MCP hook. Pins arrive with the first prompt, not before it.
- An edit to a page reaches the next prompt that matches the page. An edit to a pinned page reaches Claude after `/clear`, compaction or a new session.
- If the server can't be reached, the prompt goes through without Knowledge.

## License

[Apache License 2.0](LICENSE)

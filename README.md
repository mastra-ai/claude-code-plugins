# Mastra Claude Code plugins

Claude Code plugins from [Mastra](https://mastra.ai). This repo is a Claude Code plugin marketplace named `mastra`.

| Plugin | What it does |
|---|---|
| [`mastra-knowledge`](plugins/mastra-knowledge) | Adds pinned Knowledge and updates when pins change. |

## mastra-knowledge

The plugin connects Claude Code to a Mastra Knowledge instance as one **agent scope**, for example `agent:support`. Claude Code then reads and writes only what that agent may.

### What the hooks send

The hooks send only the **session ID and hook event** to `knowledge_context`. They never send your prompt text or search for matching pages.

- **With the first prompt:** Claude gets the full pinned context visible to the agent scope.
- **Before each later prompt:** Claude gets only new or edited pins and short notices for removed pins. If nothing changed, the hook adds nothing.

If the server has no snapshot for the session, it sends the full pinned context again.

The hook only reads. Claude can still use the server's `knowledge_*` tools to read more. It can also write, if your role allows it.

### Choose an agent ID and get the MCP URL

Claude Code runs your agent, not Mastra. You give the connection a name, such as `support`, and grant `agent:support` access to specific scopes. For example, let it read support guides and write to a notes scope. Connections with the same ID share those grants. Your own account can further limit access.

1. In Platform, open your Knowledge instance and select **Connect an agent → MCP**.
2. Select or enter an **Agent ID**. Review **Read-only scopes** and **Read and write scopes**. If you need changes, ask an organization admin to update the scopes and select **Save grants**.
3. To sign in with your account, choose **OAuth → Claude Code** and copy the MCP URL from the setup command. It names your Knowledge instance and your agent, such as `?project=<instance-id>&agent=support`. To use an app token, follow [the app token steps](#use-an-app-token-instead-of-signing-in) instead of the install commands below. Don't add a separate MCP server; the plugin registers one.

### Install

Replace the example URL with the URL you copied. Run these commands in a terminal:

```
claude plugin marketplace add mastra-ai/claude-code-plugins
claude plugin install mastra-knowledge@mastra \
  --config knowledge_mcp_url='https://knowledge-api.mastra.ai/v1/knowledge/mcp?project=<instance-id>&agent=support'
```

To change the URL later, run `/plugin` in Claude Code and configure `mastra-knowledge`.

### Use an app token instead of signing in

Use Node.js on macOS or Linux. On Windows, use WSL for both setup and Claude Code. The header helper uses Node built-ins only.

Set `KNOWLEDGE_SUPPORT_TOKEN` in the setup shell for `agent:support`. Copy the plugin command from **App token → Claude Code**. It saves the token in a private file under `~/.mastra/knowledge/<encoded server origin>/support.token` before installation. Do not paste the token into plugin settings. Restart Claude Code. You can unset the variable after setup.

If `/mcp` reports a rejected header, check the token file, its permissions (600), and whether the token is still active. Rerun setup and reconnect. To switch to OAuth, reinstall with the OAuth URL (no `tokenFile=1`). Remove the old file when you no longer need it.

### Sign in with OAuth

1. Start a new Claude Code session and run `/mcp`.
2. Pick `plugin:mastra-knowledge:knowledge` and choose **Authenticate**.
3. Sign in with your Mastra account in the browser tab that opens.

You must be a member of the organization that owns the Knowledge instance. Until you sign in, prompts work but get no Knowledge. The hook does not start a sign-in.

### Notes

- If the server can't be reached, the prompt goes through without Knowledge.

## License

[Apache License 2.0](LICENSE)

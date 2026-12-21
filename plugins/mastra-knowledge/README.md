# Mastra Knowledge for Claude Code

The hooks send only the **session ID and hook event** to `knowledge_context`. They never send your prompt text or search for matching pages.

- **At startup, after `/clear`, or after compaction:** Claude gets the full pinned context visible to the agent scope.
- **Before each prompt:** Claude gets only new or edited pins and short notices for removed pins. If nothing changed, the hook adds nothing.

If the server has no snapshot for the session, it sends the full pinned context again.

It only reads. Claude can still use the server's `knowledge_*` tools to read more or, with a member's access, write.

## Set up with an app token

Follow the [app token instructions](../../README.md#use-an-app-token-instead-of-signing-in). The plugin reads the agent’s environment variable at runtime.

## Set up with OAuth

Claude Code runs your agent. In Platform, choose **Knowledge → Connect an agent → MCP** and give the connection an agent ID, such as `support`. Grant `agent:support` access to the scopes it needs. Other clients using the same ID share those grants.

Choose **OAuth → Claude Code** and copy the MCP URL, including `?agent=support` for this example. [Install the plugin from the private marketplace](../../README.md#install) with that URL. The plugin registers the MCP server for you.

Start a new Claude Code session. Run `/mcp`, select `plugin:mastra-knowledge:knowledge`, and choose **Authenticate**. Sign in with your Mastra account in the browser. Until you sign in, prompts go through without Knowledge.

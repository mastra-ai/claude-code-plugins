# Mastra Knowledge for Claude Code

Adds the Knowledge an agent scope should see to each Claude Code prompt, read through the agent Knowledge MCP:

- **First prompt of a session:** the agent scope's pinned pages.
- **Every prompt:** up to 3 pages whose name, description or matching lines hold at least two of the prompt's key words, within 1,500 tokens.
- **After `/clear` or compaction:** the pinned pages again.

It only reads. Claude can still use the server's `knowledge_*` tools to read more or, with a member's access, write.

## Set up with OAuth

Claude Code runs your agent. In Platform, choose **Knowledge → Connect an agent → MCP** and give the connection an agent ID, such as `support`. Grant `agent:support` access to the scopes it needs. Other clients using the same ID share those grants.

Choose **OAuth → Claude Code** and copy the MCP URL, including `?agent=support` for this example. [Install the plugin from the private marketplace](../../README.md#install) with that URL. The plugin registers the MCP server for you.

Start a new Claude Code session. Run `/mcp`, select `plugin:mastra-knowledge:knowledge`, and choose **Authenticate**. Sign in with your Mastra account in the browser. Until you sign in, prompts go through without Knowledge.

At launch Claude Code runs no MCP hook, so pins arrive with the first prompt, not before it.

# Mastra Knowledge for Claude Code

Adds the Knowledge an agent scope should see to each Claude Code prompt, read through the agent Knowledge MCP:

- **First prompt of a session:** the agent scope's pinned pages.
- **Every prompt:** up to 3 pages whose name, description or matching lines hold at least two of the prompt's key words, within 1,500 tokens.
- **After `/clear` or compaction:** the pinned pages again.

It only reads. Claude can still use the server's `knowledge_*` tools to read more or, with a member's access, write.

## Set up

1. In Knowledge, open **Connect an agent**, pick the agent and copy its MCP URL (it ends in `?agent=<name>`).
2. Install: `/plugin marketplace add mastra-ai/claude-code-plugins`, then `/plugin install mastra-knowledge@mastra`, and enter that URL when asked.
3. Run `/mcp`, pick `plugin:mastra-knowledge:knowledge` and sign in. Hooks don't start a sign-in; until you do, prompts go through without Knowledge.

At launch Claude Code runs no MCP hook, so pins arrive with the first prompt, not before it.

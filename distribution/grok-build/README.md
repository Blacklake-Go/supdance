# SupDance Studio for Grok Build

Connect your SupDance account to find projects and storyboards, check available models and quotes, and open SupDance Studio. Creation that uses credits requires your confirmation on the SupDance website.

## Connect in Grok Build

For a project-level connection, merge the `supdance` entry in `mcp.json` into your project's `.cursor/mcp.json`. Reopen the MCP settings or reload the project, then connect the SupDance server and approve the account in your browser. Start by asking Grok Build to list your SupDance projects. In a tool-only client, use the workspace link returned by `open_supdance_studio`.

For an Agent SDK project, define a connection named `supdance` with `oauth: true` and URL `https://www.supdance.com/ai-connect-grok/mcp`. Set the public client ID `MCP_OAUTH_SUPDANCE_CLIENT_ID=supdance-grok-build` and run `agent-sdk mcp oauth supdance`. Use the [official SDK instructions](https://docs.grok.com/build/agents-window/agent-sdk/guides/mcp-oauth) to place the connection in your project.

Manage or revoke account access on the [SupDance connections page](https://www.supdance.com/ai-connect-grok/supdance-auth/connections). If a new authorization is required, reconnect from Grok Build using the same account.

[Privacy](https://www.supdance.com/openai-plugin/privacy) · [Terms](https://www.supdance.com/openai-plugin/terms) · [Support](https://www.supdance.com/openai-plugin/support)

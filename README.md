# Core for AI assistants

[Core](https://core-it.tools) is a service desk for managing tickets, companies, projects and time. The `core-it` plugin connects your assistant to your Core workspace and includes three skills for recurring service desk tasks. You can also connect directly to the remote MCP server to use Core tools without installing the skills.

## Sign in

Enable Core in your client and follow the browser OAuth prompt. Choose a workspace and select **Read only** for reports and recommendations or **Read and write** to make changes. Core limits each action to your existing permissions. Never paste tokens into chat, configuration files or issues.

To check the connection, ask “Which Core workspace am I connected to?” To switch workspaces, revoke the connection under **Settings → Agents** in Core and sign in again.

## Skills

| Skill | Try asking |
| --- | --- |
| [daily-service-summary](skills/daily-service-summary/SKILL.md) | Summarize my open tickets, time logged today and upcoming customer QBRs. |
| [unassigned-ticket-triage](skills/unassigned-ticket-triage/SKILL.md) | Suggest an owner for each unassigned ticket and explain why. |
| [one-on-one-prep](skills/one-on-one-prep/SKILL.md) | Help me prepare for a one-on-one with a teammate using their open tickets and SLA risks. |

Triage proposes and assigns only active staff who have accepted their invite, and only open, unassigned tickets when you explicitly choose the ticket and owner and have write access. A one-on-one briefing can show your own time entries and any colleague hours or ticket time entries your Core permissions allow.

## Install

### Cursor

For a local test, copy the contents of this repository into `~/.cursor/plugins/local/core-it` so that `plugin.json` sits directly inside that folder. Use a real directory. Restart Cursor and enable the Core MCP server. For a Cursor Marketplace install, search for **Core** by Rooted Software and select **Install** if it is available.

[Cursor’s plugin reference](https://cursor.com/docs/reference/plugins) supports both root `plugin.json` and `.cursor-plugin/plugin.json` but does not specify precedence between them. This repository uses only the root Agent Plugins manifest for Cursor. It discovers `skills/` and `mcp.json` directly.

### Claude Code

Run these commands in Claude Code to add Rooted Software’s GitHub marketplace and install the plugin.

```text
/plugin marketplace add Rooted-Software/core-ai-plugin
/plugin install core-it@rooted-software
```

Use `/mcp` to check the connection. Claude Code reads `.claude-plugin/plugin.json`, the shared `skills/` folder and `.mcp.json`.

### Claude.ai and Claude Desktop

Open **Connectors**, choose **Add custom connector**, name it Core and enter `https://core-it.tools/api/mcp`. Select **Connect** and sign in. A workspace administrator may need to add the connector first.

### OpenAI Codex

Add Rooted Software’s marketplace and install the plugin.

```sh
codex plugin marketplace add Rooted-Software/core-ai-plugin
codex plugin add core-it@rooted-software
```

Open a new session and follow the Core browser sign-in prompt. To connect just the MCP server, run `codex mcp add core --url https://core-it.tools/api/mcp`, then `codex mcp login core` if needed.

### ChatGPT

To add Core as a custom connector or app, open **Plugins → + → Add custom MCP server** if your workspace allows it. Enter `https://core-it.tools/api/mcp`, choose OAuth and review the permissions. Create and install the plugin, then select Core in a new chat.

### Other MCP clients

Add `https://core-it.tools/api/mcp` as a remote **Streamable HTTP** server. Use a client that supports browser OAuth with dynamic client registration. See the [Core MCP guide](https://core-it.tools/docs/guides/mcp-server) for tool names, permissions and limits.

## Validate and package

Run `node scripts/validate.mjs` from the repository root. With Claude Code installed, also run `claude plugin validate . --strict`.

The [portable MCP schema](https://agent-plugins.org/schemas/1.0.0/mcp.schema.json) rejects extra server fields. Root `mcp.json` relies on OAuth discovery. [OpenAI submission](https://developers.openai.com/plugins/deploy/submission) requires explicit OAuth metadata in `extensions.com.openai.auth`. Run `scripts/build-openai-zip.sh` with Node and zip installed. It prints the path to a fresh ZIP containing `plugin.json`, the shared skills, PNG assets, MIT license and `openai/mcp.json` packaged as `mcp.json`. The script does not upload anything.

## Privacy

Your assistant receives the Core records returned by the tools you use. Check your workspace and access level before requesting customer information. Review [Core’s privacy policy](https://core-it.tools/privacy) and [terms of service](https://core-it.tools/terms).

## Support

Report plugin issues on [GitHub](https://github.com/Rooted-Software/core-ai-plugin/issues). This repository is public. Leave out customer data, ticket details and credentials.

## License

[MIT](LICENSE)

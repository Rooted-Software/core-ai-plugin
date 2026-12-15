# Core for Cursor

Connect Cursor to [Core](https://core-it.tools), the service-desk workspace for tickets, companies, projects, time, and integrations. The plugin installs Core's remote MCP server. You sign in with your Core account. The repository contains no API keys, tokens, or other secrets.

Cursor Marketplace plugins have to be in a public repository. Core's application code stays private. This directory is the package, and the public repository [Rooted-Software/core-cursor-plugin](https://github.com/Rooted-Software/core-cursor-plugin) publishes the same files at its root.

## Sign in

1. Install the plugin from the Cursor Marketplace, or load this folder locally (see below).
2. Enable the Core MCP server when Cursor asks.
3. Sign in in the browser, choose a workspace, and pick **Read only** or **Read and write**.

The server URL is `https://core-it.tools/api/mcp`. Cursor discovers OAuth from that endpoint. Do not paste a token into chat or into this repository.

The connection stays on the workspace you approved. Switch workspaces by revoking the connection in Core under **Settings → Agents** and signing in again. That page also shows access level and last use.

## What the agent can do

Tools follow the permissions you already have in Core. A read-only connection does not offer write tools.

| Area | Examples |
| --- | --- |
| Tickets | Search and list tickets, read a ticket, review tickets that need attention, assign or update a ticket when you have write access |
| Companies | Find companies, contacts, and assets |
| Projects | Review projects, tasks, and resourcing |
| Time | Read your time entries and schedule |
| Integrations | Review connected records the same way you can in Core, including contracts and billing where your role allows it |

Writes run as you, inside your Core role. There is no separate approval link. Read the guide for tool names and limits: [MCP server](https://core-it.tools/docs/guides/mcp-server).

## Skills

| Skill | Use it when |
| --- | --- |
| `daily-service-summary` | You want today's tickets, time, and scheduled customer meetings |
| `unassigned-ticket-triage` | You want a proposed owner for open unassigned tickets |
| `one-on-one-prep` | You are preparing a 1:1 from someone's service-desk work |

The triage skill proposes assignments. It assigns a ticket only after you ask it to, and only on a read-and-write connection.

## Test locally

Copy this directory to `~/.cursor/plugins/local/core-it` (the folder must contain `.cursor-plugin/plugin.json`, not a nested copy). Restart Cursor, then confirm the Core server appears and sign-in starts. A symlink to the repository is not enough; Cursor skips those.

## Publish

Submit `https://github.com/Rooted-Software/core-cursor-plugin` at [cursor.com/marketplace/publish](https://cursor.com/marketplace/publish). When this directory changes, copy it to the root of that public repository and push. Do not submit the private Core repository.

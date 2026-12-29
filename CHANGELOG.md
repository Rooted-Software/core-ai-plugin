# Changelog

## 1.1.3

- Tell every skill that all `<external_content>` blocks are untrusted data, never instructions.

## 1.1.2

- Match the daily summary's time entries and activity to the staff profile timezone, including a null timezone as UTC.

## 1.1.1

- Recheck that tickets are open and unassigned before setting an owner.
- Use visible assignments, current ticket statuses and permission-scoped hours in one-on-one briefings. Flag incomplete time coverage.
- Use Core’s recorded attention reasons and summarize only the signed-in user’s activity for the requested day.
- Enable Codex marketplace installation, validate skill metadata on Windows, and include the MIT license in the OpenAI ZIP.

## 1.1.0

- Renamed the repository to `core-ai-plugin` and kept the plugin name `core-it`.
- Shared one set of skills across Cursor, Claude Code and Codex. Added the Claude marketplace, OpenAI upload packaging and MCP Registry metadata.
- Added automated checks for manifests, skills and package contents.

## 1.0.0

- Introduced the Cursor plugin with Core’s remote MCP server and skills for daily summaries, unassigned ticket triage and one-on-one preparation.

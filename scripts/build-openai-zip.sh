#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
node scripts/validate.mjs >&2

# Start fresh so a previous archive can never contribute stale files.
archive="$(mktemp -d)/core-it.zip"
zip -qX -MM "$archive" plugin.json skills/*/SKILL.md assets/logo.png assets/icon.png
zip -qXj -MM "$archive" openai/mcp.json
printf '%s\n' "$archive"

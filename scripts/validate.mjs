import assert from "node:assert/strict";
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";

const json = new Map();
const secrets = [
  /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/,
  /\b(?:gh[pousr]_|github_pat_|sk-|xox[baprs]-|sb_secret_)[\w-]{16,}/,
  /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/,
  /\beyJ[\w-]+\.[\w-]+\.[\w-]+/,
  /\bBearer\s+[\w.+/=-]{10,}/i,
  /(?:api[_-]?key|password|token|secret)["']?\s*[:=]\s*["']?[\w.+/=-]{8,}/i,
];

function scan(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (path === ".git") continue;
    assert(!entry.isSymbolicLink(), `${path}: symlink`);
    if (entry.isDirectory()) {
      scan(path);
      continue;
    }
    assert(entry.isFile() && lstatSync(path).size <= 1_000_000, `${path}: expected file up to 1 MB`);
    const text = readFileSync(path, "utf8");
    assert(!secrets.some((pattern) => pattern.test(text)), `${path}: possible secret`);
    if (path.endsWith(".json")) {
      try {
        json.set(path, JSON.parse(text));
      } catch {
        throw new Error(`${path}: invalid JSON`);
      }
    }
  }
}
scan(".");

const plugin = json.get("plugin.json");
const marketplace = json.get(".claude-plugin/marketplace.json");
const server = json.get("server.json");
assert.match(plugin.version, /^\d+\.\d+\.\d+$/);
assert(marketplace.name === "rooted-software" && marketplace.plugins.length === 1, "Unexpected marketplace");
for (const entry of [plugin, json.get(".claude-plugin/plugin.json"), ...marketplace.plugins]) {
  assert(entry.name === "core-it" && entry.version === plugin.version, "Plugin identity mismatch");
}
assert(marketplace.version === plugin.version && server.version === plugin.version, "Version mismatch");
assert(server.name === "io.github.rooted-software/core", "Unexpected registry name");
assert(
  typeof server.description === "string" &&
    server.description.trim() &&
    [...server.description].length <= 100,
  "Registry description must be 1–100 characters",
);

const url = "https://core-it.tools/api/mcp";
const remote = { type: "streamable-http", url };
assert(isDeepStrictEqual(server.remotes, [remote]), "Registry remote mismatch");
assert(isDeepStrictEqual(json.get("mcp.json").mcpServers, { core: remote }), "Invalid portable MCP config");
assert(
  isDeepStrictEqual(json.get(".mcp.json").mcpServers, { core: { type: "http", url } }),
  "Invalid Claude MCP config",
);
const servers = json.get("openai/mcp.json").mcpServers;
assert(Object.keys(servers).length === 1, "OpenAI accepts one MCP server");
const { extensions, ...transport } = servers.core;
const auth = extensions["com.openai"].auth;
assert(
  isDeepStrictEqual(transport, remote) && auth.type === "oauth" && auth.client.mode === "dcr",
  "OpenAI requires Core with OAuth and dynamic registration",
);
for (const key of ["authorizationUrl", "tokenUrl", "registrationUrl"]) {
  assert(new URL(auth[key]).protocol === "https:", `${key} must use HTTPS`);
}

const skills = readdirSync("skills");
for (const required of ["daily-service-summary", "one-on-one-prep", "unassigned-ticket-triage"]) {
  assert(skills.includes(required), `Missing skill: ${required}`);
}
for (const folder of skills) {
  const path = join("skills", folder, "SKILL.md");
  const text = readFileSync(path, "utf8").replaceAll("\r\n", "\n");
  const header = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(text)?.[1];
  assert(header, `${path}: missing frontmatter`);
  assert(/^name:(.*)$/m.exec(header)?.[1].trim() === folder, `${path}: name must match folder`);
  const description = /^description:(.*)$/m.exec(header)?.[1].trim();
  assert(description && !/^(?:#.*|""|''|null|~)$/.test(description), `${path}: missing description`);
}
console.log("Validated %d JSON files and %d skills for core-it %s", json.size, skills.length, plugin.version);

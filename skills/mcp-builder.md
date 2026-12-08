# MCP Builder

Build high-quality MCP (Model Context Protocol) servers: tools well-designed for LLMs to accomplish real tasks against an external service.

## Overview

An MCP server's quality is measured by how well it enables LLMs to complete real-world tasks. The tools you expose are an API designed for agents, not for humans: names must be discoverable, descriptions concise, results focused, errors actionable. A server with a beautiful dashboard and vague tool descriptions is a failed server.

## When to use

- Building an MCP server that integrates an external API or service, in Python (FastMCP) or TypeScript (the MCP SDK).
- Extending or auditing an existing server's tool surface.

When NOT to use:

- A one-off script the agent can run directly — an MCP server pays for itself only when the integration is reused across sessions or clients.
- The service already has an official, well-designed MCP server.

## The process

### Phase 1 — Research

1. Read the target service's API docs: authentication, endpoints, pagination, rate limits, error shapes.
2. Study the current MCP specification's tool concepts (tools, annotations, resource links) at modelcontextprotocol.io, and the current SDK docs for your language. Do not write a server from memory — the SDK surface changes.

### Phase 2 — Design

1. **Coverage vs workflow tools.** Balance comprehensive endpoint coverage with specialized workflow tools. When in doubt, prefer coverage: agents compose operations better than you can guess. Add workflow tools for the 2–3 journeys users actually take.
2. **Naming:** consistent prefix plus action verb — `github_create_issue`, `github_list_repos`. The prefix groups the server in the client's tool list.
3. **Descriptions:** what the tool returns, when to use it, what the parameters mean — concise. The agent reads every description on every call; verbosity here is a tax on every run.
4. **Results:** focused, filtered, paginated. Never dump whole collections into a context window.
5. **Errors:** actionable — what went wrong, and what to try next. A 401 should say "credentials missing or expired", not return a stack trace.

### Phase 3 — Implement

1. Python: FastMCP. TypeScript: the MCP SDK. Follow the current SDK's API exactly.
2. Validate inputs at the boundary; give every parameter a type and a description.
3. Timeouts and bounded retries on network calls; no silent truncation — if you cap a result, say so in the response.

### Phase 4 — Test

1. Run the server with MCP inspector (or the client's dev mode) and call every tool once: one happy path and one error path each.
2. Check: could a fresh agent pick the right tool from the descriptions alone? Are error messages actionable? Does pagination actually bound the response?
3. Verify auth failure modes report clearly instead of crashing or hanging.

## Output

The server implementation (files in the project), plus a report: tools implemented, the test evidence (inspector or client runs, including the error-path results), and known gaps.

---

*Adapted from `mcp-builder` in [anthropics/skills](https://github.com/anthropics/skills) (Apache License 2.0; see that repository's third-party notices).*

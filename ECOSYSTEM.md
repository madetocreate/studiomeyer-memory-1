# StudioMeyer Ecosystem

Authorize each MCP service with its own credentials.

## MCP services

| Product | Connect | Monthly pricing |
| --- | --- | --- |
| **[Memory](https://github.com/studiomeyer-io/studiomeyer-memory)** | `https://memory.studiomeyer.io/mcp` | Free €0, Pro €19, Team €59, Custom on request |
| **[CRM](https://github.com/studiomeyer-io/studiomeyer-crm)** | `https://crm.studiomeyer.io/mcp` | [CRM plans](https://studiomeyer.io/en/services/crm) |
| **[RAG](https://studiomeyer.io/en/services/rag)** | `https://rag.studiomeyer.io/mcp` | [RAG plans](https://studiomeyer.io/en/services/rag) |

Memory prices apply to new subscriptions. Existing subscriptions and lifetime licenses retain their terms. See the [Memory profile table](README.md#connect-over-mcp) and use `tools/list` to check which tools your connection exposes.

## Claude Code Plugin Suite

Install everything with one command:
```bash
/plugin marketplace add studiomeyer-io/studiomeyer-marketplace
```

119 tools, 21 slash commands, 5 skills, 3 subagents. [Marketplace repo](https://github.com/studiomeyer-io/studiomeyer-marketplace).

## Open Source Tools

| Project | What it does |
|---------|-------------|
| **[AI Shield](https://github.com/studiomeyer-io/ai-shield)** | LLM security middleware (325 tests, zero deps) |
| **[Darwin Agents](https://github.com/studiomeyer-io/darwin-agents)** | Self-evolving AI agents with A/B testing |
| **[Agent Fleet](https://github.com/studiomeyer-io/agent-fleet)** | Multi-agent orchestration for Claude Code |
| **[MCP Video](https://github.com/studiomeyer-io/mcp-video)** | Video production via MCP (FFmpeg + Playwright) |

## How Memory connects

Use Memory for project facts and decisions, CRM for contacts and follow-ups, and RAG to check original document passages.

---

Built by [StudioMeyer](https://studiomeyer.io) · AI agency from Mallorca, Spain.

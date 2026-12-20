<!-- studiomeyer-mcp-stack-banner:start -->
> **Part of the [StudioMeyer MCP Stack](https://studiomeyer.io)** — Built in Mallorca 🌴 · ⭐ if you use it
<!-- studiomeyer-mcp-stack-banner:end -->

# StudioMeyer Memory

[![smithery badge](https://smithery.ai/badge/cod-gb2l/StudioMeyer-Memory)](https://smithery.ai/servers/cod-gb2l/StudioMeyer-Memory)

> Persistent memory for AI agents. The hosted MCP endpoint lists 56 tools by default, including interactive knowledge graph visualization.

[![MCP Registry](https://img.shields.io/badge/MCP-Registry-blue)](https://registry.modelcontextprotocol.io/servers/io.studiomeyer/memory)
[![Glama](https://glama.ai/mcp/servers/studiomeyer-io/studiomeyer-memory/badges/score.svg)](https://glama.ai/mcp/servers/studiomeyer-io/studiomeyer-memory)

## A note from us

We have been building tools and systems for ourselves for the past two years. The fact that this repo is small and has few stars is not because it is new. It is because we only just decided to share what we have built. It is not a fresh experiment, it is a long story with a recent commit.

We love building things and sharing them. We do not love social media tactics, growth hacks, or chasing stars and followers. So this repo is small. The code is real, it gets used, issues get answered. Judge for yourself.

If it helps you, sharing, testing, and feedback help us. If it could be better, an issue is more useful. If you build something with it, tell us at hello@studiomeyer.io. That genuinely makes our day.

From a small studio in Palma de Mallorca.

## What is this?

StudioMeyer Memory gives AI agents persistent memory across sessions. Instead of starting fresh every conversation, your agents learn, remember, and improve over time.

The hosted `/mcp` endpoint defaults to the `admin` tool profile. Smaller tool selections are available at `/mcp?profile=agent` (16 tools) and `/mcp?profile=team` (22 tools). The four tools at `/mcp-directory` are `recall_memory`, `save_memory`, `find_entities` and `get_entity`.

## Connect in 10 Seconds

### Claude Desktop / Cowork
Settings → Connectors → Add URL:
```
https://memory.studiomeyer.io/mcp
```

### Claude Code
```bash
claude mcp add --transport http memory https://memory.studiomeyer.io/mcp
```

### Cursor / VS Code / Windsurf / Zed
```bash
npx mcp-remote https://memory.studiomeyer.io/mcp
```


## REST API

For custom agents, scripts, and integrations:

```bash
# 1. Sign up
curl -X POST https://memory.studiomeyer.io/api/signup \
  -H "Content-Type: application/json" \
  -d '{"email": "you@example.com"}'

# 2. Store a memory
curl -X POST https://memory.studiomeyer.io/api/learn \
  -H "Authorization: Bearer nex_your_key" \
  -H "Content-Type: application/json" \
  -d '{"category": "insight", "content": "Users prefer dark mode"}'

# 3. Search
curl -X POST https://memory.studiomeyer.io/api/search \
  -H "Authorization: Bearer nex_your_key" \
  -H "Content-Type: application/json" \
  -d '{"query": "user preferences"}'
```

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/signup` | Create account, get API key |
| `GET` | `/api/account` | Account info, plan, limits |
| `POST` | `/api/learn` | Store a learning |
| `POST` | `/api/search` | Search all knowledge |
| `POST` | `/api/decide` | Log a decision |
| `POST` | `/api/entity` | Create/update entity |
| `POST` | `/api/import` | Import from ChatGPT/Claude/Gemini/Copilot/Perplexity |
| `POST` | `/api/backfill` | Generate embeddings |
| `GET` | `/api/export` | Export all data (Markdown) |
| `POST` | `/api/checkout` | Upgrade plan (Stripe) |

The running server publishes its [supported REST data API](https://memory.studiomeyer.io/openapi.json). The [repository reference](openapi.yaml) also describes signup, verification, import and checkout.

## SDKs

Generate a typed client from the [hosted REST OpenAPI specification](https://memory.studiomeyer.io/openapi.json).

## Features

### Core Memory
- Hybrid search combines semantic vectors (`text-embedding-3-large`, 1,024 dimensions), trigram and full-text matches, graph traversal, time and contradiction signals. When a question names an entity, a topic phase ranks its facts and those of its neighbours by the remaining search terms.
- Duplicate detection skips identical learning text within the same project and category. Similar entries can be flagged for review.
- **10 learning categories** — pattern, mistake, insight, research, architecture, and more
- **Decision logging** — track choices with reasoning for traceability

### Knowledge Graph (All Plans)
- **Entities** — people, tools, projects, concepts
- **Observations** — facts attached to entities with temporal validity
- **Relations** — typed, directional connections between entities
- **Graph traversal** — 2-hop BFS search through connections
- **Temporal queries** — "What was true on March 15th?"

### Intelligence
- **Contradiction Detection** — automatically flags conflicting facts
- **Trust Weighting** — verified memories win near-ties over unverified agent claims (memory-poisoning defense, July 2026)
- **Multi-tenant-safe vector search** — `hnsw.iterative_scan` keeps tenant/project filters from silently swallowing results; an embedding-dimension guard makes config drift loud instead of silently degrading search
- **FadeMem Adaptive Decay** — important memories fade 6x slower
- **Confidence Scoring** — 0-1 scores with temporal decay
- **Bi-temporal Model** — event time + ingestion time
- The dream cycle can consolidate memories. Merging learnings during this cycle requires explicit opt-in. The maintenance tools can also backfill missing embeddings.

### Multi-Agent
- **Agent namespaces** — scope memories to specific agents
- **Cross-agent search** — search across all agents by default
- **Shared Knowledge Graph** — one graph, multiple agents

### Import
- **5 platforms** — ChatGPT, Claude, Gemini, GitHub Copilot, Perplexity
- **LLM extraction** — entities, learnings, decisions, relations
- **Preview mode** — analyze before importing

## Benchmark — LongMemEval

**86% on LongMemEval 50q stratified, GPT-4o judged** (Run S957b, 1 May 2026, Anthropic Sonnet 4.6 as answer generator).

Per-category breakdown:

| Category | Score |
|----------|-------|
| temporal-reasoning | 92% |
| multi-session | 92% |
| single-session-user | 100% |

**Caveat for honesty:** S957b ran against memory-server v3.16.10, before the v3.16.11 cross-project search-leak fix landed (LIVE on production since 2 May 2026). The 86% may be 1-3 percentage points inflated by cross-question help. A clean 50q re-run with the fix in place is the next planned wave once cost-control safeguards in the bench script are wired up. Realistic range after the re-run: **78-86%**.

The [StudioMeyer Memory Whitepaper](https://studiomeyer.io/services/memory/whitepaper) describes the benchmark methods and limitations, retrieval on the knowledge graph and confirmation of changes.

**Reference scores from other vendors (publicly published):**

| System | Aggregate | Temporal | Source |
|--------|-----------|----------|--------|
| StudioMeyer Memory | 86% | 92% | this README |
| Mem0 (Managed Platform) | 93.4% | 93.2% | mem0.ai/blog April 2026 — Token-Efficient Memory Algorithm |
| Mem0 BEAM 10M tokens | 48.6% | 16.3% | mem0.ai/research — production-scale collapse |
| Mastra Observational Memory | 94.87% (gpt-5-mini) | — | mastra.ai/blog/observational-memory |
| Hindsight | 91.4% | 79.7% | published |
| Zep | 63.8% | — | arXiv 2501.13956 |

**What we are honest about:** in aggregate we sit below Mem0 Managed (93.4%) and Mastra OM with gpt-5-mini (94.87%). Our differentiators are architecture and production behavior — bi-temporal knowledge graph included from the Free tier (Mem0 charges $249/mo for graph features), production-scale stability (Mem0 itself reports 48.6% aggregate / 16.3% temporal at 10M tokens), EU Nuremberg storage + GDPR, and the live interactive 3D knowledge graph as part of the standard tool surface — verified unique among AI memory SaaS as of April 2026.

## Pricing

<!-- product-pricing:start -->
| Plan | Monthly price | Entities | Active facts | Active learnings | Requests/day | Automatic reranking | Agentic search |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| **Free** | €0 | 100 | 500 | 1,000 | 5,000 | No | No |
| **Pro** | €9 | 1,000 | 10,000 | 25,000 | 50,000 | Yes | Yes |
| **Team** | €19 | Unlimited | Unlimited | Unlimited | Unlimited | Yes | Yes |
<!-- product-pricing:end -->

Every plan includes the knowledge graph and lists the 56 tools in the default hosted profile. Plan limits apply when the tools run.

All clients on an account share the default MCP limit of 60 requests per minute. Authenticated requests for connection setup and tool discovery also count toward the daily limit. The service records daily usage asynchronously.

Free search runs without a generative language model. Pro and Team can rerank results during search and run a follow-up query. On any plan, you can call `nex_rerank` separately when a provider is configured. Saving a fact, importing data and ending a session may also invoke a model.

All plans support API keys, agent attribution and imports. Imported records count toward storage limits. Free and Pro can store up to ten times their active fact allowance across current facts, older versions and proposals. Archived learnings fall outside the active count. Lifetime licenses have separate terms.

## Reading and exporting a project

Memory can return a complete table as a read-only export with a SHA-256 checksum. To deliver part of a graph, select a project or a group of entities and provide an explicit recipient using `audience`. Existing records start as internal. A recipient-specific export includes only explicitly released records and checks their sources. Available formats include JSON and Portable Memory 1.2. [Whitepaper](https://studiomeyer.io/de/services/memory/whitepaper)

## Writing facts and transferring memories

Call `nex_guide` with `{"topic":"writing"}` for dated facts, evidence and directed relationships. Use `{"topic":"transfer"}` for a selected conversation export or pasted memory list. It explains how to preview separate batches and account for partial writes.

## Checking results

Use `secondQuery` with `nex_search` to compare a second phrasing. Both result lists keep their own evidence. If the first hit lacks a requested version, identifier or date, `missing_exact_evidence` tells you to check the source. Use `secondPass: false` to skip additional lookups. A saved search route requires explicit agreement.

When you ask for a recommendation, `nex_search` can return prior failures and contrary evidence separately. Set `countercheck: true` to request it explicitly or `false` to skip it. The original results keep their ranking.

Link decisions, learnings and observations to current facts in the same project with `basisIds`. Use `nex_entity_history` with `action: "impact"` and the old observation ID to find records that may need review. The action leaves those records unchanged. Use `check_evidence` to inspect provenance. Hosted Memory has no access to a private document archive. Use `correction_tests` to check supported correction sequences without exporting the original text or identifiers.

Use `focus` for a task-specific briefing. Set `reviewWhen` on a decision and call `nex_decide` with `action: "check_review"` and the decision ID to see which conditions have supporting facts.

## Sessions, reads and corrections

Pass a stable `conversationId` with every MCP call in one conversation. Different
conversations under the same account use separate sessions. `agentId` attributes or
filters knowledge; it is not a conversation boundary. Clients without
`conversationId` retain the legacy session behavior.

Use `readOnly: true` on read operations to avoid memory and session mutations.
`trackUsage: false` on retrieval also disables session bookkeeping and memory
reinforcement. SaaS request quotas and security accounting still apply. Write
operations with `readOnly: true` return an error.

Similarity alone does not authorize replacing a fact. Non-identical near matches
are preserved as separate learnings with update guidance. To correct a learning, call
`nex_learn_update` with its exact `id` and replacement `content`; short corrections
are valid. The response reports whether the new embedding was stored or is pending.
Search rank is a ranking score, not a percentage; abstention reports its reason
separately from the returned candidates.

To permanently delete one learning, use `nex_learn_archive` with `action: "delete"`,
the exact `id` and `confirm: true`. Use the archive action when you need to restore it later.

For controlled changes such as replacing an entity fact or merging entities, request
a preview with `dryRun: true`. On the stateless `/mcp` endpoint, repeat the same
change with the returned `confirmToken` and omit `dryRun`. The token works once
within five minutes for the same account, tool, parameters and selected records.
Both calls must reach the same server process. A client that supports MCP forms
can connect to `/mcp-confirm`, where the form takes precedence. Marking a
learning as human-verified (`verified: true`) requires the form.

In the full hosted profile, use `nex_entity_replace` to correct a fact when you
know its entity and leading keyword. For example, select `Rollout, Thursday`
on Project Atlas with `keyword: "Rollout"` and propose
`replacementContent: "Rollout, Friday"`. The whole field before the first
comma must match, ignoring case and surrounding spaces. A preview returns
the current fact's ID and text alongside the proposed text. Confirm the
unique match by form or token as described above. With zero or multiple
matches, the server returns candidate IDs and text without writing. A
confirmed successor inherits the core flag. The earlier version remains
available through `nex_entity_history`. An account at its retained fact-version
limit can still preview a change. Saving a further version requires available capacity.

## Product facts and release checks

[product-manifest.json](product-manifest.json) is generated from the same source
that supplies plan limits and the 56 tools of the full hosted profile.
Standalone and hosted installations share this registry. A stdio client that
does not support MCP Apps lists one fewer tool. For the negotiated count on
your connection, open the Quick Start in `nex_guide`. The Postman collection
covers REST operations.

Run `node scripts/sync-product-facts.mjs --check` before publishing documentation.
On a new server release, export its manifest, run the script without `--check`,
and review the resulting diff. Daily plan limits are separate from the configurable
MCP request burst limit (default 60 requests per minute per tenant).

## Security

- **Magic Link Authentication** — email verification on every sign-in. No passwords stored. You receive a single-use link that expires in 10 minutes. Nobody can access your data without proving email ownership.
- **OAuth 2.1** with PKCE S256 — latest authentication standard
- **Own Postgres in the EU** (Hetzner Nuremberg, Germany) — GDPR-ready, no third-party database provider
- **Tenant-scoped access**: application queries bind data to the authenticated tenant; database RLS is not currently the enforcement layer.
- **Secret Scanner** — prevents accidental storage of API keys/passwords
- **Data Export** — `GET /api/export` anytime
- **Transport encryption**: HTTPS for the hosted endpoint.
- **AI processing**: embeddings and optional model features send relevant content to configured providers. EU database storage does not imply EU-only model processing. Secret scanning is not general PII anonymization.

## Examples

See the [examples/](examples/) folder:
- Python basic usage
- LangChain integration
- CrewAI multi-agent
- TypeScript basic
- ChatGPT import
- Official SDK usage

## Resources

- **Documentation:** Built-in — call `nex_guide("quickstart")` via MCP
- **Postman Collection:** [Download](postman/StudioMeyer-Memory-API.postman_collection.json)
- [Hosted REST OpenAPI specification](https://memory.studiomeyer.io/openapi.json)
- **MCP Registry:** [io.studiomeyer/memory](https://registry.modelcontextprotocol.io/servers/io.studiomeyer/memory)

## About StudioMeyer

[StudioMeyer](https://studiomeyer.io) is an AI and design studio based in Palma de Mallorca, working with clients worldwide. We build custom websites and AI infrastructure for small and medium businesses. Production stack on Claude Agent SDK, MCP and n8n, with Sentry, Langfuse and LangGraph for observability and an in-house guard layer.

## License

MIT — see [LICENSE](LICENSE). The memory server is a hosted service — this repository contains documentation and examples.

## Links

- 🌐 [memory.studiomeyer.io](https://memory.studiomeyer.io)
- 🏢 [studiomeyer.io](https://studiomeyer.io)
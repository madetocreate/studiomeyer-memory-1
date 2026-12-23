<!-- studiomeyer-mcp-stack-banner:start -->
> **Part of the [StudioMeyer MCP Stack](https://studiomeyer.io)** · Built in Mallorca 🌴 · ⭐ if you use it
<!-- studiomeyer-mcp-stack-banner:end -->

# StudioMeyer Memory

> Save a project decision in one AI client and find it in another. StudioMeyer Memory keeps facts, earlier versions and their connections in a shared knowledge graph.

[![MCP Registry](https://img.shields.io/badge/MCP-Registry-blue)](https://registry.modelcontextprotocol.io/servers/io.studiomeyer/memory)
[![Glama](https://glama.ai/mcp/servers/studiomeyer-io/studiomeyer-memory/badges/score.svg)](https://glama.ai/mcp/servers/studiomeyer-io/studiomeyer-memory)

## Screenshots

![StudioMeyer Memory overview](assets/screenshots/memory-product-overview.png)
*Product overview*

![Knowledge Graph demo](assets/screenshots/memory-knowledge-graph-demo.png)
*Knowledge Graph demo*

![MCP quick connect](assets/screenshots/memory-mcp-quick-connect.png)
*Connect via MCP in seconds*

## Which variant?

Use **StudioMeyer Memory** when several devices or agents need the same account and knowledge graph. This repository contains the hosted connector's documentation and examples. Connect an MCP client using the instructions below.

For a single machine, [**local-memory-mcp**](https://github.com/studiomeyer-io/local-memory-mcp) runs over stdio and stores records in SQLite. Its MIT-licensed source is available there. You can use its 25 tools without an account or API key. The two products have separate stores. The local JSON export works with the local `memory_import` tool. The hosted importer reads the [chat exports listed below](#import).

## Connect over MCP

Use Streamable HTTP with an API key or sign in with OAuth 2.1. You can sign in with Google, GitHub, Discord or email. For email sign-in, follow the link or enter the eight-digit code from the same message. Start with `https://memory.studiomeyer.io/mcp-base` as the recommended slim default (10 core tools, also included in the Free plan). For maintenance or the full admin catalog, choose another endpoint below. Your account permissions and client determine which tools you can use. Run `tools/list` on your connection to see the actual list.

| Profile | Endpoint | Without MCP Apps | With MCP Apps |
| --- | --- | ---: | ---: |
| `kern` | `https://memory.studiomeyer.io/mcp-base` | 10 | 12 |
| `pflege` | `https://memory.studiomeyer.io/mcp?profile=pflege` | 18 | 20 |
| `admin` (default) | `https://memory.studiomeyer.io/mcp` | 56 | 56 |
| `directory` | `https://memory.studiomeyer.io/mcp-directory` | 4 | 4 |

Use `kern` to search, save and correct facts. Choose `pflege` to review history, merge entries or replay a session. The full `admin` catalog is intended for administrators and existing integrations. Choosing a profile changes the tool list. It grants no additional permissions or paid features. Clients with MCP Apps can display a graph and timeline. The directory connection exposes three read tools and one explicit save action (`find_entities`, `get_entity`, `recall_memory`, `save_memory`).

### Claude Desktop / Cowork
In Settings, open Connectors and add this URL.
```
https://memory.studiomeyer.io/mcp-base
```

### Claude Code
```bash
claude mcp add --transport http memory https://memory.studiomeyer.io/mcp-base
```

### Cursor

In MCP settings, add an HTTP server, enter `https://memory.studiomeyer.io/mcp-base` and sign in through the browser.

### Grok Bot

Send this prompt and open the sign-in card in the chat.

> Set up StudioMeyer Memory for me at https://memory.studiomeyer.io/mcp-base and read nex_guide after I sign in.

### ChatGPT

Your workspace needs permission to add custom MCP servers. On the web, open Plugins, add a custom MCP server and enter `https://memory.studiomeyer.io/mcp-base`. Choose OAuth, review the access request and sign in. Check which tools are available before using them in chat.

### Other clients using a local bridge

```bash
npx mcp-remote https://memory.studiomeyer.io/mcp-base
```


## REST API

To connect a script or custom agent, sign up, verify your email and use the API key as a Bearer token.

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
| `GET` | `/api/export` | Download a limited Markdown snapshot |
| `POST` | `/api/checkout` | Upgrade plan (Stripe) |

The running server publishes its [supported REST data API](https://memory.studiomeyer.io/openapi.json). The [repository reference](openapi.yaml) also describes signup, verification, import and checkout.

## SDKs

Generate a typed client from the [hosted REST OpenAPI specification](https://memory.studiomeyer.io/openapi.json).

## Features

### Core Memory
- Hybrid search combines semantic vectors (`text-embedding-3-large`, 1,024 dimensions), trigram and full-text matches, graph traversal, time and contradiction signals. When a question names an entity, a topic phase ranks its facts and those of its neighbours by the remaining search terms.
- Duplicate detection skips identical learning text within the same project and category. Similar entries can be flagged for review.
- **10 learning categories** · pattern, mistake, insight, research, architecture, and more
- **Decision logging** · track choices with reasoning for traceability

### Knowledge Graph (All Plans)
- **Entities** · people, tools, projects, concepts
- **Observations** · facts attached to entities with temporal validity
- **Relations** · typed, directional connections between entities
- **Graph traversal** · 2-hop BFS search through connections
- **Temporal queries** · "What was true on March 15th?"

### Intelligence
- **Contradiction Detection** · automatically flags conflicting facts
- **Trust Weighting** · verified memories win near-ties over unverified agent claims (memory-poisoning defense, July 2026)
- **Multi-tenant-safe vector search** · `hnsw.iterative_scan` keeps tenant/project filters from silently swallowing results; an embedding-dimension guard makes config drift loud instead of silently degrading search
- **FadeMem Adaptive Decay** · important memories fade 6x slower
- **Confidence Scoring** · 0-1 scores with temporal decay
- **Bi-temporal Model** · event time + ingestion time
- The dream cycle can consolidate memories. Merging learnings during this cycle requires explicit opt-in. The maintenance tools can also backfill missing embeddings.

### Multi-Agent
- **Agent namespaces** · scope memories to specific agents
- **Cross-agent search** · search across all agents by default
- **Shared Knowledge Graph** · one graph, multiple agents

### Import

The [portal](https://studiomeyer.io/en/portal/memory) and the REST API support different import formats. Portal imports require Pro or Team. All three standard plans support `POST /api/import` with the following options.

- **5 platforms** · ChatGPT, Claude, Gemini, GitHub Copilot, Perplexity
- **Optional AI extraction** · Pro and Team can extract entities, learnings, decisions and relations. Set `extractWithLLM` to `false` for basic extraction, including in previews. Free always uses basic extraction.
- **Preview mode** · analyze before importing

## LongMemEval-S results

On 21 December 2026 we ran all 500 questions from the filtered LongMemEval-S set in an isolated evaluation. The original GPT-4o judge accepted **462 of 500 answers (92.4%)**, including 30 correct abstentions. It accepted 412 of the 450 answers to questions we had not previously examined.

An experimental adapter selected conversation turns for each question. OpenAI Luna read those turns and wrote the answers. The test excluded conversations belonging to other questions. The score describes this specific setup. It does not measure accuracy in a live Memory account.

The [Memory whitepaper, chapters 4 and 5](https://studiomeyer.io/whitepapers/memory.pdf) documents the selection method, models, scoring criteria and limitations.

## Pricing

<!-- product-pricing:start -->
[Monthly prices for new subscriptions](https://studiomeyer.io/en/services/memory#pricing) · Free €0, Pro €19, Team €59, Custom on request.

Free and Pro each cover one person. Team includes five people, including the owner. Ask about additional seats at around €12 per person per month. AI agents share the account limits and do not use seats.

### Connect your team

1. **Owner.** Sign in to [Memory → Team](https://studiomeyer.io/en/portal/memory/team) with the email you used at checkout. Invite up to four people by email and choose read or edit access. Each pending invitation reserves a seat for seven days. People you add can read the existing knowledge in your Memory.
2. **Member.** Open your invitation and accept it in the portal with the invited email address. You do not need your own subscription. [Connect your AI app](https://studiomeyer.io/en/services/memory#connect) using that same address, then choose the team. If you already have a personal connection, reconnect to choose. Personal data in your own Memory stays separate.
3. **Permissions.** Readers can search and read team knowledge. Editors can also add and change it. After a role change, reconnect your app. Removing a member or leaving a team ends access.

Existing subscriptions and lifetime licenses retain their terms.
<!-- product-pricing:end -->

### Service limits

The current service limits for Free, Pro and Team are listed below. Custom limits follow your contract. Check `GET /api/account` for your limits, access scopes, supported provider keys and whether Memory enforces a separate AI budget on your account.

| Plan | Entities | Active facts | Active learnings | Requests/day | Automatic reranking | Agentic search |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| **Free** | 100 | 500 | 1,000 | 5,000 | No | No |
| **Pro** | 1,000 | 10,000 | 25,000 | 50,000 | Yes | Yes |
| **Team** | Unlimited | Unlimited | Unlimited | Unlimited | Yes | Yes |

All clients on an account share the default MCP limit of 60 requests per minute. Authenticated requests for connection setup and tool discovery also count toward the daily limit. The service records daily usage asynchronously.

**Free.** Semantic search and storage can use embeddings. Free runs without generative AI or reranking, including when you save facts, import data or end a session.

**Pro and Team.** Saving a fact, previewing or importing data and ending a session can use a language model. Depending on the provider and your settings, search can rerank results or issue a follow-up query. If your profile lists `nex_rerank`, you can also call it separately with a configured provider.

**Provider keys.** Pro and Team can use their own OpenRouter and Jina keys. The provider bills the key owner for calls made with that key. Hosted embeddings and chat responses in the web portal use separate service credentials. The account field `providerBudget` reports the status of hosted embeddings and language model limits. It does not show a balance or remaining credits.

All three standard plans support API keys, agent attribution and REST imports. Imported records count toward storage limits. Free and Pro can store up to ten times their active fact allowance across current facts, older versions and proposals. Archived learnings fall outside the active count.

## Reading and exporting a project

Memory can return a complete table as a read-only export with a SHA-256 checksum. To deliver part of a graph, select a project or a group of entities and provide an explicit recipient using `audience`. Existing records start as internal. A recipient-specific export includes only explicitly released records and checks their sources. Available formats include JSON and Portable Memory 1.2. [Whitepaper](https://studiomeyer.io/de/services/memory/whitepaper)

## Writing facts and transferring memories

Call `nex_guide` with `{"topic":"writing"}` for dated facts, evidence and directed relationships. Use `{"topic":"transfer"}` for a selected conversation export or pasted memory list. It explains how to preview separate batches and account for partial writes.

## Checking results

Since Memory 3.74.7, `nex_search` can return relevant turns from several imported conversations. The `sessions` field includes the date and a turn number for each listed session. Pass `sessionId` and `turn` inside `episodeContext` to read the original.

Since Memory 3.75.0, a question that needs more than one piece of evidence can get a second search on Pro and Team. When the completeness check is available and names a gap, Memory searches for it and keeps the leading hits of both rounds. Set `agentic: false` to switch the follow-up search off.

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

Use `nex_entity_replace` to correct a fact when you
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

[product-manifest.json](product-manifest.json) lists prices, service limits and the tool names for each profile, with and without MCP Apps. The Postman collection covers REST operations.

Run `node scripts/sync-product-facts.mjs --check` before publishing documentation. Test the Python example offline with `python -m unittest discover -s examples` after installing Requests.
On a new server release, export its manifest, run the script without `--check`,
and review the resulting diff. Daily plan limits are separate from the configurable
MCP request burst limit (default 60 requests per minute per tenant).

## Security

- Authorize a compatible MCP client via OAuth 2.1 with PKCE. The available Memory scopes are `memory:read`, `memory:write`, `memory:maintain`.
- The hosted service uses HTTPS and stores data in PostgreSQL at Hetzner in Nuremberg, Germany.
- The application filters requests by account. PostgreSQL row-level security also applies to hosted Memory content tables.
- Embeddings and optional AI features may send relevant content to configured model providers outside the EU.
- Secret scanning checks for supported patterns. It cannot remove all personal information.
- Use `GET /api/export` for a limited Markdown snapshot. The [Memory portal](https://studiomeyer.io/en/portal/memory) provides account data in JSON.

## Examples

See the [examples/](examples/) folder:
- Python basic usage
- LangChain integration
- CrewAI multi-agent
- TypeScript basic
- ChatGPT import
- [Check monthly prices with Python](examples/06-sdk-usage.py) using the public catalog. This example needs no API key.

## Resources

- For built-in help, call `nex_guide` with `{"topic":"quickstart"}` if your profile lists it.
- **Postman Collection:** [Download](postman/StudioMeyer-Memory-API.postman_collection.json)
- [Hosted REST OpenAPI specification](https://memory.studiomeyer.io/openapi.json)
- **MCP Registry:** [io.studiomeyer/memory](https://registry.modelcontextprotocol.io/servers/io.studiomeyer/memory)

## About StudioMeyer

[StudioMeyer](https://studiomeyer.io) is an AI and design studio based in Palma de Mallorca, working with clients worldwide. We build custom websites and AI infrastructure for small and medium businesses. Production stack on Claude Agent SDK, MCP and n8n, with Sentry, Langfuse and LangGraph for observability and an in-house guard layer.

## License

The [MIT license](LICENSE) covers the documentation and examples in this repository. StudioMeyer operates the hosted service.

## Links

- 🌐 [memory.studiomeyer.io](https://memory.studiomeyer.io)
- 🏢 [studiomeyer.io](https://studiomeyer.io)

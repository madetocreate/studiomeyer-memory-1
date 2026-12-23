# 3.76.0 (2026-12-23)

- The change log for Team accounts records which API key or app connection wrote a change. Changes from before this release carry no key.
- The service can list, open and correct the entries of an account, and it can end a directly bought plan at the end of the paid period. The [portal](https://studiomeyer.io/en/portal/memory) does not show these functions yet.
- `robots.txt` keeps crawlers off the MCP endpoints.

# 3.75.0 (2026-12-23)

- On Pro and Team, a question that needs more than one piece of evidence can get a second search. When the completeness check names a gap, Memory searches for it and keeps the leading hits of both rounds. Set `agentic: false` to switch the follow-up search off.
- Counting questions, questions about a current or an earlier state and comparisons of two values can start this check, in English and German.
- When you ask what you said or did yourself, replies of the assistant among imported turns count less.
- With `asOf`, a relative time such as "10 days ago" counts from that day.
- An import that was cut off during AI extraction keeps its complete items and reports the cut in `warnings`.

# 3.74.7 (2026-12-23)

- Show matching turns from different imported conversations in `nex_search`. The session list points to original turns via `episodeContext`.
- Mark expired entity facts with `[SUPERSEDED]` when they appear in formatted search results.

# 3.74.6 (2026-12-22)

- The [StudioMeyer portal](https://studiomeyer.io/en/portal/memory) shows confirmed Memory usage and app connections. Paid owners can run supported imports, manage their OpenRouter and Jina keys and replay sessions. Team owners can view recent changes.
- For automation, account owners can create, edit and revoke scoped keys. People invited to Team sign in with their own email address. Team owners can manage agent keys without using a seat.
- A verified direct subscription opens Stripe for invoices and payment methods. The portal checks for an active direct subscription before it opens a second checkout.
- `nex_recall_timeline` accepts more date formats. Times without a time zone are interpreted as UTC. An explicit date range takes precedence over a rolling day count.

# 3.74.5 (2026-12-22)

- Check provider budget status, supported keys and access limits with `GET /api/account`. Tool profiles change the list of tools your app sees. Your account permissions still apply.
- Free supports semantic search and basic REST imports without generative AI. The [service limits](README.md#service-limits) explain when paid plans can use a language model and which calls use a personal key.

# 3.74.4 (2026-12-22)

- Invite people by email in the [team portal](https://studiomeyer.io/en/portal/memory/team). Members sign in with their own address and select the shared Memory in their AI app.
- Owners can manage reader and editor access. The five included seats cover the owner and up to four invited people.

# 3.74.3 (2026-12-22)

- After checkout, the Memory portal opens. Cancelling checkout returns you to the plans. Check your subscription status in the portal to confirm the payment.
- The [public catalog example](examples/06-sdk-usage.py) reads monthly prices without an account or API key.

# 3.74.2 (2026-12-22)

- New monthly subscriptions use Free €0, Pro €19 for one person, Team €59 for five people or Custom on request. Existing subscriptions and lifetime licenses retain their terms. The [service limits](README.md#service-limits) are listed separately.

# 3.74.0 and 3.74.1 (2026-12-22)

- Choose the ten-tool `kern` profile or the eighteen-tool `pflege` profile on eligible plans. MCP Apps can add two views to each. The full catalog and the four directory operations remain available to authorized clients.
- Memory checks access scopes and seat limits on the server. Paid accounts can use their own OpenRouter and Jina keys.

# 3.73.8 (2026-12-21)

- Hosted content queries run under the signed-in account. PostgreSQL row-level security and application filters both enforce this boundary.

# 3.73.6 (2026-12-20)

- The published plan table includes active fact limits, request rates and search options. Manifest schema 2 drops unused key, import and reranking quotas. Search features are listed under `plans.<plan>.search`.
- The separate `nex_rerank` tool remains available on Free. Automatic reranking during search is available on Pro and Team.

# 3.73.5 (2026-12-19)

- When you ask for the price of one product, search gives more weight to a statement that names the product and quotes its price or says it is free.

# 3.73.4 (2026-12-19)

- Hosted confirmation rules and the 56-tool catalog are unchanged. Operators running the local stdio server can set `NEX_CONFIRM_FORMS=off` in its process environment. Reconnect after changing the setting.
- With this option, preview a controlled change with `dryRun: true`, review the result and repeat the same request with the returned single-use `confirmToken` in place of `dryRun`. The token expires after five minutes. It records an agent action and cannot grant human verification.

# 3.73.3 (2026-12-19)

- Entity summaries now show `comparisonsOpen`, the number of distinct open fact pairs matching the filters across all pages. This includes pairs outside the displayed core facts.
- Dated release checks recognise results expressed as fractions or in words. Conflicting prices or durations still need review even when they appear in release reports.
- The guide explains why a batch that fails two different content checks returns `OBSERVATION_WRITE_FAILED` and how to find each reason in `data.errors`.

# 3.73.2 (2026-12-18)

- An entity summary now falls back to current matches if there are no matching core facts. The response sets `summaryFallback` and preserves the original core flags.
- Exact current summaries and full responses show open comparisons. A short message reminds readers to check dates and projects when multiple facts may be valid.
- Dated reports for distinct releases and issue openings with corresponding later release notes no longer trigger automatic comparison links just because they describe different outcomes.

# 3.73.1 (2026-12-18)

- Compact replies now include up to three comparison links per current fact on exact, full entity reads. Check the linked project and source before replacing a fact.
- `nex_entity_observe` returns `INJECTION_DETECTED` for blocked prompt injections in previews and writes. Rejection details identify each input by index without quoting it. Secret checks still report `SECRET_DETECTED`.

# 3.73.0 (2026-12-18)

- New facts stay available in their original wording when the model is unsure or suggests a change. Compare the suggested IDs and project scopes before correcting anything. Older quarantine cases keep their existing review history.
- Distinct learnings can coexist across projects. Low quality scores are advisory. Secret and injection checks still apply.
- Troubleshooting searches filter routine deployment announcements, including legacy decision titles. Failure reports and explicit history searches remain available.

# 3.72.1 (2026-12-17)

- The import report counts missing or ambiguous relationship endpoints separately from failed lookups and writes. Both are included in the skipped total.
- Search leaves usage and activation unchanged on abstention by default.
- The journal records retry reasons and outcomes for malformed replies. Hosted reviews keep their standard confidence threshold.

# 3.72.0 (2026-12-17)

- Attach a lesson to up to eight entities in the same project with `entityIds`. Open an exact entity to see up to three excerpts. A suggested mention is labelled separately and never stored as a link. Use `includeLearnings: false` to hide the excerpts.
- Use `deployment_event` for routine handoffs. Troubleshooting filters routine deploy notices before selecting the top results. The handoff timeline remains available.
- Imports require unambiguous exact entity names or aliases. An abstained search leaves usage counts and parked lessons unchanged.
- Unreadable model verdicts receive one retry. Hosted fact review keeps the 0.8 threshold by default. Write responses indicate missing author information.

# 3.71.0 (2026-12-16)

- Select the interactive overview with `nex_graph_view` and `{"view":"overview"}`. Search, drag, pinch to zoom and highlight stored connections. Visible counts and totals distinguish partial maps. Radial stays the default.
- Graph, timeline and replay announce both MCP Apps URI fields and complete initialization. Structured graph data survives extra client fields. A text-only response reports the counts.
- Document optional decision references in the REST observation result.

# 3.70.0 (2026-12-15)

- A new fact can cite a decision by its labelled UUID or unique prefix in the same project. Inspect `decisionReferences` on write and `factReferences` in `nex_link` graph or trace. Superseded decisions stay identifiable. Search ranking and existing links stay unchanged.
- When proposed wording changes during a merge, check the original submission under `merged-content-drift`. This review alone leaves service health unchanged.
- Identical retries of a new open review reuse its ID across both entity write tools. A provider failure during a retry remains visible separately.

# 3.69.2 (2026-12-14)

- Read the date after the complete keyword, including commas inside parentheses.
- Match earlier names to unambiguous aliases even when the name contains a version number.
- See why a fact needs review and check the number of open facts in private health. Eligible identical retries reuse a pending proposal.

# 3.69.1 (2026-12-14)

- Ask about the connections of one named entity to see incoming and outgoing relationships first.
- Find a former name even when the fact starts with a list of aliases and continues with another sentence.
- Preview a replacement by keyword when a date and other details follow in parentheses.
- Check each tenant-scoped table reference separately during release testing.

# 3.69.0 (2026-12-14)

- Find explicit German objections and alternatives in the selected project. Projectless checks now disclose their scope.
- Inspect source coverage per requested fact, distinguish admission from evidence and review decisions whose sources changed.
- Read quarantine approvals from either side of the review and receive optional keyword and date hints on fact writes.
- Preview new connections, review suggested aliases and prioritize descriptions of tool use in inventory questions.
- Apply validity intervals to relation reads and writes, including imports and merges. Allow larger briefings to surface more relevant core facts within their budget.

# 3.68.1 (2026-12-14)

- Ignore explicit zero counts such as “null Risiko” and “0 errors” in counterevidence. Continue checking for other warnings and conditions in the same statement.

# 3.68.0 (2026-12-14)

- Review distinct archive sources and up to three explicit steps from a current fact to dependent records. Missing evidence remains visible.
- Inspect overlapping runtime versions on a named instance without changing data.
- Search for objections within the relevant project, distinguish maintenance and approval roles, and prefer explicit routes over generic links.
- Reopen a closed relation as a new interval. Keep the active-edge uniqueness check, reject ambiguous merges, and return controlled error codes.
- Close a session with its full ID. Request a separate diagnostics field for session and search calls without sharing request text or identifiers.

# 3.67.3 (2026-12-13)

- A request for briefing text with `nex_context` now preserves the text on compact connections, including calls with client metadata. Use `compact:true` for text or `includeFormatted:true` for text with structured context.

# 3.67.2 (2026-12-13)

- Compare the tool fingerprint after reconnecting with the same profile. It now includes the descriptions the connection lists.
- The guide explains possible conflicts in write previews and links that can prevent a move. End a relation by setting its end time while keeping any existing evidence.
- Review historical questions, advice and assigned responsibilities with more precise search hints. Supported German verb forms can suggest a decision review.
- Use the conversation ID and the session ID returned by start to distinguish retries from a new session. Briefings can show overdue quarantine cases without an assigned agent.

# 3.67.1 (2026-12-13)

- Briefings prioritize core facts and show how many were included. A focus with several terms needs two distinct matches for a due fact.
- An observation preview marks a matching keyword as a possible conflict. A move blocked by a linked review now identifies the review and the fact’s role.
- Preview how many missing writers have evidence in the quarantine journal. No author or approval changes during the preview.
- Reload `tools/list` after a hosted upgrade. The embedded guide explains `schemaVersion` and `secondPass.historyHint`.

# 3.67.0 (2026-12-13)

- Inspect the origin of a fact and link new decisions, learnings and observations to their supporting facts with `basisIds`.
- Check downstream effects and run anonymized correction tests with `nex_entity_history`. Revision history alone does not count as a dependency.
- Look for contrary evidence with `countercheck`. Search keeps the original ranking and confidence.
- Preview graph edits, inspect references and quarantine outcomes, and check the tool schema version after an upgrade.

# 3.66.0 (2026-12-13)

- Compare a second search phrasing, check exact values and save a search route with explicit consent.
- Focus the briefing on the current task and revisit decisions as new evidence arrives.

# 3.65.0 (2026-12-11)

- `nex_guide` includes the `writing` and `transfer` topics. They cover directed graph relationships, corrections and verification of independently prepared import batches. The full hosted catalog contains 56 tools.

# 3.64.0 (2026-12-11)

- Download a read-only account snapshot or an explicitly released part of the graph. Formats include JSON and Portable Memory 1.2.
- Read large entities in pages. Preview a quarantine review and correct the project of a decision while retaining its ID and date.
- Core facts can use available session context and alias-aware search recognizes the entity a question names.

# 3.63.1 (2026-12-03)

- The Quick Start in `nex_guide` now shows how many tools your current
  connection offers. The full hosted `/mcp` connection offers 56 tools.
- Removed the standalone `nex_sm_bridge` tool. Agents using the same tenant
  can read and write shared knowledge with the standard Memory tools.
- This release updates server dependencies. Hosted clients can continue using
  their existing connection. For licensed self-hosted installations running
  Node.js 18, upgrade to Node.js 24 LTS before installing Memory 3.63.1.

# 3.63.0 (2026-12-03)

- Added `nex_entity_replace` to the full hosted profile. Preview a single current fact by entity and leading keyword, then confirm by form or single-use token. The successor keeps the core flag and links back to the earlier version.
- An account at its retained fact-version limit can still preview a correction. The hosted service checks capacity within the transaction before storing another version, including when two entities are updated concurrently.
- The default hosted catalog now lists 56 tools. The complete registry has 57, including the optional standalone bridge. The directory connector continues to list four tools. Section 2.11 of the German whitepaper gives a worked example. [Whitepaper](https://studiomeyer.io/services/memory/whitepaper)

# 3.62.0 (2026-12-02)

- Controlled entity changes support a preview and a single-use confirmation token on the hosted MCP endpoint. Clients that negotiate a form use it, including for human verification.
- The hosted catalog lists 55 tools by default. The separate directory connector lists four. The [whitepaper](https://studiomeyer.io/services/memory/whitepaper) documents the confirmation flow and retrieval measurements.

# 3.42.0 (2026-09-25)

- Align current prices, quotas, hosting and tool registry metadata with the server-generated product manifest.
- Document explicit corrections, isolated conversations, read-only memory access and confirmed learning deletion.
- Separate MCP tools from the REST subset and document ranking and abstention honestly.
- Remove retired MCPize connection instructions and unsupported RLS/encryption claims.
- Add deterministic documentation drift checks.

# Changelog

## 1.3.0 (August 2026)

Server-side release wave on the hosted service (memory.studiomeyer.io). No breaking changes; all 56 tools keep their shapes.

- **Context that respects your working area:** projects can be grouped into working areas (a client area, a product area). Session context and proactive suggestions now rank knowledge from the area you are working in first; facts from other areas still surface, ranked lower and labelled with their origin project. Configurable per deployment; without a mapping, behaviour is unchanged.
- **Session project decides where knowledge files:** starting a session with a `project` now also sets where saves without their own project land, so a session's knowledge stops ending up untagged. Saves that should hold everywhere take `project: "global"`.
- **German stemming in the full-text index:** the full-text half of hybrid search now stems German as well as English, matching the query side (which always asked in German). Existing entries were re-indexed; German-language recall improves, English is unaffected.
- **The database now maintains the full-text index itself:** a trigger keeps the search index in step with every write path, and a new health check (`search_index_coverage`) reports coverage, so a gap can never grow silently.
- **Repeat-mistake recall:** mistakes tracked with a recurrence count now rank higher when their topic comes up again, so the lesson that keeps repeating is the first one you see.

## 1.2.0 — August 2026

Server-side release wave on the hosted service (memory.studiomeyer.io). No breaking changes — all 56 tools keep their shapes; six read tools gain an optional `trackUsage` parameter.

- **Knowledge-graph communities that mean something** — community detection moved from connected components to Louvain modularity clustering. On a dense graph, one bridge edge no longer merges unrelated neighbourhoods: the live graph went from one cluster holding 84% of entities to 21 topically coherent communities. The old reachability semantics remain available as `algorithm: "components"`.
- **Honest tool annotations** — read-path tools that reinforce retrieved memories by default (the memory's testing effect) now say so: annotations reflect actual behaviour, the side effect is documented in each description, and `trackUsage: false` gives a genuinely side-effect-free read for evals and audits.
- **Rerank cost contract** — the neural cross-encoder runs automatically when available (fast, feeds honest abstention); the LLM rerank fallback now requires an explicit `rerank: true`. No search pays a silent LLM call anymore, and results report which engine ran and how long it took.
- **Multi-topic questions** — "what did we learn about deployment and server security" now splits into per-topic search rounds with a question-stem transfer, and a coverage-aware selection guarantees each topic slots in the result instead of letting the hotter topic crowd out the other.
- **Measured, honestly** — a benchmark-mapper bug had under-reported recall since the dataset existed; the corrected truth on the unchanged stack is R@5 0.92 / R@10 0.97. Per-tenant memory-quality metrics (uptake, staleness, zombie contradictions, correction latency, verified fraction) are exposed via `nex_health`, with degraded-marker honesty when a sub-metric falls back.
- **Episodic memory is never superseded** — auto-resolution no longer treats textual similarity between two distinct EVENTS (two runs, two games, two deploys) as evidence one replaced the other; both destructive paths are guarded and resolution is an atomic compare-and-swap.

## 1.1.0 — June 2026

Server-side release wave on the hosted service (memory.studiomeyer.io). No breaking changes — all 56 tools keep their shapes; `nex_consolidate` gains a `dream` action and a `maxClusters` budget parameter.

- **Dream Cycle** — offline consolidation with a global view: recurring episodic memories are distilled into lasting semantic facts (LLM-distilled with conservative confidence; source episodes are preserved and linked, never replaced), contradictions are flagged for review, confidence decay and lifecycle tiers are rebalanced, and a searchable dream report is written. Runs automatically (daily, gated) or on demand with a dry-run preview.
- **Retrieval reinforcement** — accessing a memory strengthens it: frequently used facts stay present, and archived facts that prove relevant again are reactivated. Spacing damping prevents feedback loops.
- **Timeless facts** — semantic facts now age damped, so a lasting truth is no longer buried by recency while fresh memories stay unaffected.
- **Honest abstention v2** — two independent evidence signals (semantic similarity plus a cross-encoder) decide when the server answers versus honestly reporting "no confident information" — measured at zero false abstains on the internal retrieval harness.

## 1.0.0

Initial public release.

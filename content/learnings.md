---
id: "learnings"
label: "Learnings"
eyebrow: "05 / The living record"
title: "Keep the reasoning.\nChange your mind."
description: "A concise record of decisions, unknowns and evidence to collect. No evaluation results are claimed yet."
updated: "14 December 2026"
---

## How to capture a session

Decided: the explicit choice, rationale, scope, date and decision record. Unresolved: the remaining question and evidence needed. Next: the concrete action and owner when known.

Accepted decision records below are the authority for choices, subject to the supersession noted in each record. Experience describes the current product model. Research records observations and hypotheses; it cannot silently override accepted decisions. Update the definition and mark supersession together when a decision changes.


## Competitor watchlist

Research queue, not a verified current comparison. No feature or pricing claims are asserted here. Review products directly before drawing a market conclusion.

### Figma ecosystem

Watch native design generation, design context and review workflows. Ask what remains valuable when execution is already inside the design tool.

### Cursor & general-purpose agents

Use as the fair baseline: same model where possible, equivalent context and comparable task difficulty. Compare total effort, not only generation speed.

### v0, Lovable & Replit

Watch brief-to-prototype workflows and critique/revision. Investigate where design reasoning, interruption and decision continuity create a distinct benefit.


### Hermes Agent [Optional infrastructure candidate]

Assess orchestration reuse rather than copying its assistant interface. Capabilities documented upstream are research leads, not measured advantages over our PoC. See the dated evidence below and Strategy’s matched task.

## Open questions

### Where does the effort advantage appear?

Which bounded tasks benefit most? How much reading and correction offsets time saved in execution?

### What context is enough?

What minimum onboarding package produces credible work? When should the agent ask for evidence instead of continuing?

### Does the rationale map improve decisions?

Test whether it helps people challenge assumptions without duplicating or overwhelming the guided presentation.

### What makes continuity valuable?

Can scoped, supersedable decisions outperform ordinary document access? What failure would justify a more complex retrieval system?


### Would an independent critic catch missed weaknesses?

Experiment with an independent critic on the same brief and render. Compare its observations with the generalist’s dated inspection notes and blind reviewers’ findings at comparable compute. This experiment can be staged manually outside V1.

## Evidence log

Not started. Capture each session’s task, context versions, time, costs, interventions, quality rubric, grounding failures and choice to reuse. Keep the pre-presentation inspection, version reference and subsequent rationale together so a reviewer can trace which observations informed a revision. Record blind judgements before revealing the condition or narrative. Separate observation, interpretation and the resulting decision.

Continue if the loop, quality and reuse evidence are positive. Narrow or extend when evidence is inconclusive. Stop or pivot if supervision erases the benefit.


### Hermes discovery · 10 December 2026 [Desk research complete · trial pending]

Decided: include the bounded technical experiment only. No Hermes adoption decision has been made. The runtime and representative design test have not been executed; no task costs, performance, effort savings or integration success are claimed. The existing product model and experimental validation remain authoritative.

### Local installation and hardware [Verified documentation]

 official documentation supports the macOS desktop bundle on Apple Silicon with macOS 13 or later, or the CLI/source installer at https://hermesagent.com/install.sh. Download Desktop from the official site; review the installer before execution and record the release/commit. The older Nous domain redirects to hermesagent.com. Hank’s stated M3/24GB configuration suits this supported architecture; cloud inference avoids a local-model memory benchmark. Runtime suitability, resource use and sleep/background behaviour still need measurement. No local-model sizing claims are assumed.

Source: https://hermesagent.com/docs/getting-started/installation

### Licensing and reuse [Verified documentation]

 the repository carries MIT terms permitting use, modification and redistribution with required notices. This covers source code, not provider entitlements, model licences or registered OAuth credentials. Check dependency/skill licences before selective reuse; a fork needs its own applicable OAuth registration.

Source: https://github.com/NousResearch/hermes-agent/blob/main/LICENSE

### Provider authentication [Documented · local check pending]

 Hermes documents provider selection through hermes model, cloud API keys, and a ChatGPT/Codex OAuth route. Its direct Codex route’s eligible plan tiers and quota semantics are not documented. Credentials are stored locally; do not copy Hank’s existing Codex credentials into the trial or its logs. Inspect the installed release’s actual flow.

Source: https://hermesagent.com/docs/integrations/providers

### ChatGPT Plus and Codex entitlement [Supported route · account check pending]

 OpenAI lists Hermes Agent among apps supporting ChatGPT plan usage, linking to Nous Portal. OpenAI permits eligible Plus users to authorise participating apps to consume their existing allowance; sign-in and allowance permission are separate. This establishes a supported route, not that every local Hermes Codex login uses it. For this personal local trial, confirm the app/host, requested permissions, account eligibility, available models and usage attribution. Use the supported authorised flow or a separately budgeted API route. A successful borrowed-token login is insufficient evidence of permission.

Sources: https://learn.chatgpt.com/docs/sign-in-with-chatgpt and https://help.openai.com/en/articles/20001542-using-your-chatgpt-plan-in-other-apps-and-sites

### Incremental cost [Conditional]

 zero incremental inference spend is possible only within the authorised included allowance and with no separate tool, partner or infrastructure fees. API-key usage is billed separately. Check auxiliary model calls, vision, search, browser services and optional memory services; do not assume any free tier covers the task. Keep paid-credit use and automatic purchases off for the trial. No subscription purchase is required by this plan. Recheck terms before unattended operation; permission for personal local discovery does not establish entitlement for a future paid or hosted Orchestrator.

Sources: https://developers.openai.com/codex/auth and https://developers.openai.com/siwc/token-sharing-open-source

### Capability and isolation findings [Documented · trial pending]

 bounded persistent memory and cross-session recall; reusable agent-created skills and skill revision; scheduled workflows; model/provider routing; extensible tools; and programmatic integration. These do not establish scoped decision governance or reliable design judgement. Local terminal execution has no host isolation. Memory/skill write approvals cover their dedicated tools, with direct-file-edit bypasses documented. Test the complete tool boundary rather than relying on a setting’s name.

Sources: https://hermesagent.com/docs/user-guide/features/memory and https://hermesagent.com/docs/user-guide/features/skills

Sources: https://hermesagent.com/docs/user-guide/features/cron and https://hermesagent.com/docs/user-guide/security

Sources: https://hermesagent.com/docs/developer-guide/architecture and https://hermesagent.com/docs/developer-guide/programmatic-integration

### Runtime blockers and next evidence [Not run]

Unresolved: exact installed release and supported local subscription path; Hank’s consent and quota visibility; enforceable spend and tool isolation; Design-level scoping; event/export completeness; provider parity; and maintenance effort. No Hermes executable was found on the current shell path and no Hermes app was found in /Applications during this review. Those checks do not exclude an installation elsewhere. Setup and account verification remain prerequisites, not measured failures.

Next: run Roadmap’s capped experiment and append observed results here. Record active setup/task/recovery/adapter minutes, wall time, machine memory use, provider/model versions, tokens, subscription usage deltas, API/tool fees in original currency and AUD, failures and unknown costs. Record baseline differences and an explicit pass/fail/untested result for each probe. Preserve redacted traces and artefact references against the Design; do not store secrets in this site.

### Hermes decision criteria [Decision pending]

Adopt as infrastructure only if the matched task completes the existing review loop, all five retrieval checks preserve approved scope, trace and artefact handoffs are inspectable, tool boundaries and cancellation hold, a second provider can continue without changing the product contract, and measured benefit justifies the adapter/maintenance effort within existing capacity and budget. Compare total human effort and quality against Strategy’s existing targets; one technical task cannot prove the 30% product target. Do not adopt while any critical safety, entitlement, provenance or continuity check is failed or untested.

Selectively reuse only a separable skill, protocol pattern or subsystem whose licence, boundary and maintenance costs are understood. Name the reused part, required adapter and remaining bespoke work; demonstrate its benefit without importing the full runtime or replacing the authoritative Design records.

Use inspiration only if useful patterns emerge but runtime coupling, uncertain entitlement, isolation, portability, cost or integration effort outweighs the evidence. Record which ideas inform our own approach and why Hermes itself is deferred or rejected. Inconclusive evidence defaults to the existing PoC architecture; none of these outcomes expands scope. Hank confirms the outcome, rationale, evidence and revisit trigger in this living record.

## Source & editorial notes

Primary source: AI Design Orchestrator — PoC project plan, updated 19 October 2026. Conversation reference: “Agentic Designer idea”; accessible excerpts include onboarding, briefing and the rationale-map critique.

Some assistant responses in the linked conversation are unavailable as text. Commercial options, architecture direction and watchlist framing are working synthesis from the requested scope, not validated findings. Updated 26 October 2026.

27 October 2026: the user-supplied continuation request explicitly records today’s decisions. Earlier assistant responses are unavailable as substantive text; do not infer their wording. The new six-stage model supersedes both older loop formulations; validation remains outstanding.


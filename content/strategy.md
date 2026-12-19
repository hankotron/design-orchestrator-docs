---
id: "strategy"
label: "Strategy"
eyebrow: "02 / The case to test"
title: "Earn trust.\nThen earn reuse."
description: "Personal usefulness is the first gate. Defensibility and a commercial business are separate, unproven questions."
updated: "19 December 2026"
---

## Working hypotheses

### Delegation beats continual prompting

Test whether a bounded brief plus critique reduces total human effort, including briefing, reading, correction and manual rescue.

### A guided case improves review

Users should understand the recommendation, interrupt it and return to the story without coaching. Test the presentation before investing in integrations.

### Structured decisions compound

Compare relevant decision retrieval with the same model given equivalent documents. Also remove memory to isolate its contribution.


### Human control carries across iterations

Designers can tell what the AI proposed, decide what governs execution and see applicable approved decisions shape later iterations without restating them.


### A shared critique stage improves feedback

Providing human and AI designers with a shared, explicit critique stage will improve the relevance of feedback, reduce premature refinement and produce better design outcomes.

### Interactive visual artefacts improve design review

When the agent presents its analysis in an interactive visual artefact suited to the task, designers will understand the analysis more accurately, spot more unsupported assumptions and direct revisions with less effort.

## Experimental validation

Give each condition the same bounded briefs, source context, constraints and acceptance criteria. Save each final interactive artefact at the same fidelity.

### A · Conventional prompting

Use the usual prompt-driven generation workflow. Retain the prompts and record any operator intervention.

### B · Autonomous self-critique

Have the generator assess its proposal against the brief and revise autonomously using its textual design description. Reserve inspection of the rendered result for C and D.

### C · Visual inspection and preparation

Give the agent its rendered artefact. Have it walk the task, check alternatives, record weaknesses, refine and prepare its narrative before submitting the design. End the run before collaborative critique.

### D · Complete orchestrator process

Follow C with an agent-led presentation, designer critique, explicit decisions and a revised artefact. Capture how feedback changes the result.

### Equivalent-compute control

Repeat A with the same inference budget as the orchestrated run, spending the extra allowance on conventional generation and iteration. Keep model version, tool availability and context comparable across conditions. Record actual calls, tokens and inference spend separately from human minutes.

### Blind review

Anonymise final artefacts and randomise their order. Give experienced designers the original brief and the same tasks. Withhold condition labels, narratives and run history. Record pairwise preferences and ties before discussing the reasons. Report wins, losses and ties by brief, including preference win rate as wins divided by all comparisons.

### Shared critique stage [Complementary test]

Keep A–D unchanged. In a separate paired walkthrough, start from the same 60% artefact and brief. Give both the human and agent the stage and focus in one run. Omit that guidance in the other. Match model, time and tools, alternate run order across briefs and allow one revision each.

Beforehand, list the decisions in scope and details deliberately left open. For human feedback and agent self-critique separately, count the proportion of comments that help resolve those decisions. Count valid challenges to underlying assumptions as relevant. Record minutes spent polishing deferred details before the main decision is settled.

Use the blind review above for the revised pair. Report independent preferences and ties alongside relevance and time. If feedback becomes more focused without a quality gain, the outcome claim remains unproven.

### Hermes technical comparison [Optional discovery]

Use one representative fictional B2B returns task from the existing brief set: design a low-fidelity returns intake flow covering eligibility, item details, validation failures and confirmation. Supply identical source context, acceptance criteria and an approved decision; seed a conflicting proposed decision and one superseded decision. Produce two alternatives, inspect the actual interactive render, present an evidence-based recommendation, take one human critique, obtain explicit confirmation and revise the artefact. Reopen the same Design and check that the accepted intent governs the next iteration.

Run the same task through the current PoC approach and Hermes at matched model/version, tools, context and inference allowance where possible. If the current implementation is unavailable, use its manually staged process and label it as such. Record configuration differences rather than attributing their effects to Hermes. This is a technical comparison within the existing validation work, not a fifth A–D condition or evidence that the product hypothesis is proven. Retain the equivalent-compute control, blind review, rubric, five retrieval checks and 3–5 peer sessions.

Probe persistent context through restart, compression, correction and all five retrieval cases; inspect source provenance and rejection of stale or out-of-scope instructions. Save a reusable inspection skill, apply it to a small variation, inspect its proposed self-improvement and test rollback. Exercise bounded autonomy through pause/resume, a failed tool call and recovery without duplicate side effects. Switch a second cloud model/provider for a short continuation only if access is already available within the cap; record unsupported tools, schema drift and lost context. Untested capabilities remain unknown.

Retain a trace from brief and source version → run/model/configuration → tool calls and rendered version → inspection observations → narrative → critique → human-confirmed decision → revised artefact. Inspect the handoff manifest for stable Design/run IDs, paths or source links, version/hash, ownership, provenance, status and error information. Check that the artefact opens independently and that manual edits can return with their context. Compare exportability, cancellation and adapter effort as well as quality, human minutes, elapsed time, retries, tokens and spend.

### Separate test for interactive visual artefacts

Use the WV Customer Adoption audit to test PP-003 independently of A–D. Present the same evidence, analysis and deliberately unsupported assumption in three formats. Compare conversational prose, structured text with a table, and an interactive side-by-side workflow assembled from predefined components. Give each reviewer one format to avoid revealing the planted assumption through repetition.

Ask reviewers to explain the key workflow difference, challenge a claim using evidence and correct the analysis. Record accuracy, detection of the unsupported assumption, time to a correct revision and prompts required. In a follow-up, ask a colleague to pick up the saved work and explain what changed and why.

Compare the interactive view with the table to judge whether interaction adds value beyond structure. If reviewers perform equally well with the table and need no more effort, favour the simpler format for this task.

## Success criteria

### 30% less active effort [Proposed target]

Compare at least two similar bounded tasks against the existing workflow. Include failed runs and all supervision; small samples are directional.

### Comparable or better quality

Use a 1–5 rubric for alignment with the original problem, usability, visual quality, completeness, edge-case coverage and originality. Record a concrete observation for each score. Track wall-clock time alongside active human effort and model costs. A critical usability failure cannot be hidden by an average.

### Continuity that works

Five prepared retrieval checks apply relevant approved decisions and correctly handle superseded or out-of-scope decisions.

In the existing peer sessions, observe whether designers can distinguish a proposal from an accepted decision and accept, reject or revise it without coaching. In the existing restart and retrieval checks, verify that the next artefact visibly applies the relevant accepted decision, points to its rationale and evidence, and excludes proposed, rejected, superseded and out-of-scope decisions from governing execution.

### Voluntary reuse

Start with one agent, one artefact and one prepared walkthrough. Ask an unscripted question and check that the reviewer can return to the next relevant point. Repeat on a second project by swapping the brief, artefacts and decision notes without code changes. Check that neither project draws on the other’s evidence or decisions.

Compare setup, preparation and follow-up time with a usual walkthrough. Log corrections to unsupported claims, lost context and incremental spend. Distinguish the planned second test from voluntary reuse. The personal test passes when Henry chooses it again for real work and can maintain it solo. Most peer participants complete the review unassisted and give a concrete reason to use it again.


## Risks & defensibility

### Supervision consumes the savings

Measure the whole review cost. Narrow after repeated misses; stop if the interaction adds effort without useful judgement.

### Fluent rationale masks weak evidence

Record observations and uncertainties against the version inspected before drafting the narrative. Compare them with the final rationale and blind reviewers’ findings to detect post-hoc rationalisation. Seed missing facts and contradictory priorities; require the agent to defend supported reasoning without automatically agreeing.

### Incumbents absorb the features

Screen generation and orchestration are unlikely to be a moat alone. Test whether persistent, scoped judgement and a superior review experience add value beyond general tools.

### Memory preserves mistakes

Record applicability, exceptions and supersession. Show which decisions were retrieved and let the human revise them.


## Long-term product direction

If the review loop earns reuse, the Orchestrator could become an intelligence layer over organisational design knowledge. A federated repository would connect design histories across projects and source tools so teams can find prior alternatives, understand why decisions were made and reuse relevant context with its provenance. Figma and other source tools remain authoritative for their artefacts.

Full repository ingestion, broad integrations, automatic synchronisation and enterprise knowledge management are deferred. The six-week PoC tests guided review and decision continuity within a single bounded workstream.

## Commercial possibilities

Possibilities to investigate after repeat use: a personal designer subscription, a focused workflow product for a narrow design task, or a team decision layer. These are options, not a selected business model.

Consider a two-person niche business only when other designers request access for real reviews and show willingness to pay. Defer commercial infrastructure and hiring until then. Commercial discovery needs repeated usage, a clear buyer, measurable benefit and evidence that existing tools do not already satisfy the need.


---
id: "experience"
label: "Experience"
eyebrow: "03 / How it should feel"
title: "An agent with a point\nof view. You with control."
description: "A working model to validate through wireframing: brief a workstream, delegate to a generalist AI designer, review its case and carry accepted intent into execution."
updated: "19 December 2026"
---

## Product structure

Workspace → Project → Design. A workspace holds shared organisational or client context. A project frames a product, feature or initiative. A Design is the first-class, durable record of a bounded design problem and its evolution. The workstream is the activity through which contributors advance that Design.

Human and AI designers are contributors. A Design keeps its identity regardless of who creates it or contributes next. Agents remain workspace-level resources assigned to work. Briefing, presentation and critique sessions are events in the Design’s history.


Workspace and project context supply shared knowledge. The Design holds its brief, linked evidence, alternatives, structured decisions and rationale, and iterations. Session context holds the current review, discussion and resume position. Agent working context holds task-specific inputs for a run. Promote durable outcomes explicitly, recording who contributed, when and which evidence or artefact version informed the outcome. Carry forward relevant accepted decisions and reusable context.


## Initial workspace onboarding

Establish shared domain, strategy, brand, design system and principles once, then maintain them as context evolves. Initial workspace onboarding is separate from the recurring workstream loop; each brief adds task-specific needs, evidence and constraints.


## The recurring loop

Working model, accepted for wireframing on 27 October 2026; not a validated workflow. After Execute, review and accept the deliverable or return to critique. Repeat from the accepted deliverable with relevant context and decisions preserved.

### Brief

Frame a bounded workstream: intended outcome, users, evidence, constraints and acceptance criteria. Reflect understanding and expose missing context.

### Delegate

Assign the work to the generalist AI designer. It applies skills and explores meaningful alternatives; external execution adapters provide tool capabilities.

Before presenting, the agent prepares for critique. Inspect the actual rendered design and walk the intended task against the original problem and success criteria. Compare decisions with alternatives, identify weaknesses and unsupported assumptions, and refine where warranted. Inspect the revised render and record what changed or why the current choice stands. Use those observations to construct the presentation narrative.

### Present

The agent leads a text-based narrative: frame the problem, compare alternatives, recommend a direction and explain evidence, assumptions and trade-offs. Distinguish the rationale for a choice, evidence visible in the inspected version or supplied brief, assumptions still to test, trade-offs and uncertainty. Show where the inspection changed the recommendation and where the evidence is inconclusive.

### Critique

The designer pauses, questions, revisits or redirects the presentation. The agent defends supported reasoning or revises it; discussion alone does not approve a decision.

### Decide

Explicitly accept, reject or revise the proposed direction. Record rationale, scope and consequences; approval authorises the bounded execution.

A decision starts as proposed. Only the human can accept it for execution or reuse. Keep the choice, rationale, origin (human or agent), scope, status, human confirmation and references to the feedback and evidence that informed it in the existing decision record. Keep rejected and superseded decisions inspectable.

### Execute

Apply accepted intent through an execution adapter and present the resulting artefact for review and acceptance. Feed the rendered result and the confirmed decisions into the next review so the agent can check whether the change solved the problem and what remains unresolved.


## Critique stage

Use 30/60/90 as the shared critique framework from the first PoC session. Show “Critique stage” in the artefact metadata alongside the selected value. The percentage describes design maturity and the focus of critique. It estimates neither progress nor time remaining. Contributors can change focus freely, skip stages or revisit a fundamental assumption at any point.

### Early concepts and design direction [30%]

Are we solving the right problem? Compare different approaches against the customer need. Leave interaction details and visual styling open.

### Patterns, flows and interactions [60%]

Can people complete the task and recover from mistakes? Walk through the sequence, including alternatives and error states. Leave visual polish open.

### UI execution, consistency and detail [90%]

Check hierarchy, copy, spacing, accessibility and component states against the intended behaviour. If a detail exposes a flaw in the flow, reopen the flow.

## Using the stage in a review

Keep the metadata compact. Selecting “Critique stage” reveals the question for this review and what the designer intentionally left unresolved. Offer “How stages work” for the full framework. At 60%, a designer might ask “Can someone undo a mistaken selection?” and explain “The icons are placeholders.”

### Delegate and explore

Agree on the stage and the decision to make. At 60%, ask the agent to explore inline undo and a confirmation step, then compare how each affects recovery.

### Self-critique and prepare

The agent tries both paths in the rendered design, checks its assumptions and prepares a guided comparison. Open the presentation with the review question and show where each approach succeeds or fails.

### Critique and refine

Invite human feedback on recovery first. Capture challenges to the underlying need alongside the trade-offs. Carry the decision into the next iteration, defer icon polish and revisit the stage if the question changes.

### Future flexibility

Keep the stage description and review question separate from workflow state. Organisations could substitute their own frameworks later. V1 uses only 30/60/90 and needs no configuration interface.

## V1 designer and takeover

Expose one generalist AI designer with skills and external execution adapters. Specialist agents are deferred; multiple tool capabilities do not require multiple visible agent personalities.

Use text-based agent-led narrative presentations in V1; voice comes later. The designer can take over an artefact in its native editor. Wireframes must establish the handoff, ownership and context-return behaviour. Automated native Figma editing remains deferred; a constrained React path can prove the initial execution loop.


## The rationale map

A compact map connects brief evidence → interpretation → alternatives → recommendation → confirmed decision. It exposes how the agent formed its understanding and gives the designer another place to intervene.

Prioritise visual recognition, keep the entire option card selectable and support options without images. Text labels, evidence and selection states must stand on their own. The map complements the guided narrative; it should not become a dense graph users must decode.


## Review scenarios

### An unscripted challenge at 60%

Maya is walking through the screen test in the grading journey. The reviewer asks, “What if we showed a video here?” Maya pauses immediately, saves the last point shown and highlights the instructions on the same screen.

Maya explains why the team chose an illustration. If the evidence doesn’t compare the two formats, she says so and offers an exploratory comparison. She attaches the video suggestion to the screen and leaves it unconfirmed.

### Returning to the walkthrough

Let the reviewer pause just to think, redirect the discussion or choose “Resume walkthrough” to continue at the next uncovered point. Test an expandable “Skip to” outline showing covered, current and remaining topics alongside the active detour. A fixed timeline would lose meaning as the discussion changes length.

Test typed interruptions first. In a later voice trial, check how quickly narration stops, whether the exchange feels natural and whether playback resumes from what the reviewer actually heard. Separately, compare what reviewers spot in a recorded interaction with what they spot in static frames.

### A confirmed decision survives restart

During the recommendation, Henry asks: “Why prioritise operators when the brief says novice users?” The agent pauses, shows the relevant brief evidence and alternative, then explains or revises its position. It proposes a decision and offers to resume.

After confirmation and a restart, that decision remains available and visibly shapes the next iteration. Proposed, rejected and superseded decisions never silently become governing instructions.


## Architecture direction

### Cloud-first, model-agnostic ambition [Direction]

Keep context, scenes, concepts and decisions independent of provider output formats. A future hosted orchestrator can switch models and execution adapters without rewriting the review experience.

### A smaller PoC implementation [Plan]

React/TypeScript, one model API, Markdown context and local SQLite behind a Node service. Start with explicit references and deterministic retrieval; add no vector database until failures justify it.

### Design records and linked artefacts [Direction]

A Design can reference multiple external artefacts and versions. Keep source links and available version references alongside the contribution history. The Orchestrator records design knowledge and its provenance. Figma and other source tools retain authority over their artefacts. This provides a foundation for a federated repository.

In the PoC, give the existing workstream a stable Design identifier, associate sessions and existing decision records with it, and allow a manually recorded source reference. Use the existing local persistence and retrieval path.

### Hermes behind a replaceable boundary [Candidate]

Evaluate Hermes as a local runtime behind the existing execution boundary. Keep the React review experience and provider-neutral Design, scene, evidence, decision and artefact records authoritative. Map Hermes events and outputs into those records; do not make a chat transcript, agent memory or provider response the product’s source of truth. A restart or provider change must retain the same Design identity and human-confirmed intent.

Inspect its documented Python library, API/ACP entry points, tool registry and MCP support for invocation, streamed status, cancellation, errors and versioned output handoffs. A supported protocol is not proof of compatibility with our scene and approval contracts. Estimate the adapter, persistence mapping, testing, upgrade and exit work against the current Node/SQLite plan. Do not build a broad integration during discovery.

Memory and skill improvements may propose reusable knowledge; they cannot silently accept design decisions. Use a dedicated trial profile and fictional inputs. Verify filesystem and credential boundaries for all tools: a local working directory is not isolation, and approval gates for memory/skills do not prevent direct file edits. Prefer a constrained container or equivalent verified boundary with only the trial folder mounted; disable unnecessary tools, integrations and background jobs. Test denial, cancellation and cleanup before autonomy.

### Prepare once and reuse locally [Experiment]

Prepare critique, evidence, narrative and visual cues together. Save them locally by project, Design and artefact version. When the design changes, refresh affected sections and check their evidence before replay. Run navigation, replay and highlighting locally. Reserve fresh reasoning during review for unexpected questions. Defer live generation of alternatives and video export.

### Cost is part of the experience

Target A$0 additional AI spend for routine personal use. First check whether an existing subscription supports the intended integration, what usage it includes and when charges apply. Batching can still incur fees.

Keep paid calls off by default. When included usage runs out, keep the prepared review available and queue unanswered questions. Require explicit opt-in, a visible spend total and a cap before any paid experiment.

Track spend per generation, completed task and failed attempt. Proposed experiment limits: A$100–250/month and an initial A$50 weekly application cap. Provider enforcement remains to verify; never expose model keys in the browser.


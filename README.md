# Agentics NZ Showcase

A curated collection of projects built by the Agentics NZ community using AI agents.

## Categories

- [Featured](#featured) — Highlighted projects, pinned to the top of the gallery

The rest are themes, and the order matters. The first five are about how the work is changing, roughly from the practice outwards; the sixth is the fun stuff.

- **01** [Re-imagining work](#re-imagining-work) — Tools that change what the work is, not just how fast it gets done.
- **02** [Standards & practice](#standards--practice) — How this community works, written down so anyone can pick it up.
- **03** [Agent infrastructure](#agent-infrastructure) — What the agents run on: harnesses, orchestration, memory and inference.
- **04** [Quest-based experiences](#quest-based-experiences) — Game mechanics that get people to take part and finish.
- **05** [Experimental / R&D](#experimental--rd) — Open questions, tested with working systems.
- **06** [Side quests](#side-quests) — Small self-contained builds that exist and run.

---

## Featured

---

### Unsorry

![Unsorry](screenshots/unsorry-infographic.jpg)

Autonomous agents proving theorems in Lean 4 — SETI@Home for mathematics, where Git is the queue and the kernel is the gate.

**Description:** A distributed swarm of AI agents (Claude, Codex, Gemini) claims unproven goals from a Git-based queue and attempts formal proofs in Lean 4, with results merging only if the Lean kernel verifies every step. Trust in any single agent is irrelevant — the compiler is the sole arbiter, no `sorry` survives, and the swarm has already produced machine-verified theorems absent from mathlib.

**Stack:** Lean 4, Python 3.12, Shell, Git / GitHub coordination, AISP (AI Symbolic Protocol), mathlib4

**Builder:** [Chris Barlow](https://github.com/cgbarlow) and [Perttu Isotalo](https://github.com/perttu) for [Agentics NZ](https://github.com/agenticsnz)

**Links:**
- 🌐 Live: [unsorry.agentics.org.nz](https://unsorry.agentics.org.nz/)
- 🐙 GitHub: [agenticsnz/unsorry](https://github.com/agenticsnz/unsorry)

---

### Sovereign Engine

![Sovereign Engine](screenshots/sovereign-engine_dark.png)

A self-contained local AI inference platform — a reverse proxy managing llama.cpp backends with auth, scheduling, and a management dashboard, all in a single Docker image.

**Description:** Routes requests across multiple LLM backends behind an OpenAI-compatible API, with OIDC authentication, per-user API tokens (SHA-256 hashed), GPU memory–aware scheduling and reservations, automatic vision/projector detection for multimodal models, and TLS via manual certs or Let's Encrypt. Network isolation keeps backend containers unreachable from the host via dual Docker networks.

**Stack:** Rust (Axum), TypeScript / React dashboard, SQLite, Docker Compose, llama.cpp

**Builder:** Graham Rostron-Wood for [Agentics NZ](https://github.com/agenticsnz)

**Links:**
- 🌐 Live: [Sovereign Engine API Portal](https://api.agentics.org.nz/)
- 🐙 GitHub: [agenticsnz/sovereign-engine](https://github.com/agenticsnz/sovereign-engine)

---

## Re-imagining work

Tools that change what the work is, not just how fast it gets done. These projects don't speed up an existing process — they move where the source of truth lives, so the work itself is different afterwards.

---

### Iris

![Iris](screenshots/iris.png)

Integrated Repository for Information & Systems — a web-based architectural modeling tool.

**Description:** Create, manage, and version architectural entities, relationships, and diagrams in a repository-first system where entities are the source of truth and diagrams are projections. Supports Simple View, UML, ArchiMate, and sequence diagrams with an interactive knowledge graph, collections and sets, audit logging, and full keyboard accessibility (WCAG 2.2 AA).

**Stack:** SvelteKit, Svelte 5, @xyflow/svelte, Tailwind CSS v4, FastAPI, SQLite / Supabase (PostgreSQL), Argon2id + JWT auth

**Builder:** [Chris Barlow](https://github.com/cgbarlow)

**Links:**
- 🌐 Live: [Iris UAT](https://iris-uat.chrisbarlow.nz/)
- 🐙 GitHub: [cgbarlow/iris](https://github.com/cgbarlow/iris)

---

### Gantry

![Gantry](screenshots/gantry.png)

A repo-driven pipeline for staged, gated processes — capture the data once, render whatever document the gate asks for.

**Description:** Gantry separates the *content* of a process from the *documents* it produces. A versioned **definition** describes the stages, gates, module specs and artefact templates; an **instance** is a folder of flat markdown modules in Git that people or agents fill in, by editor or through the bundled web form. Artefacts — a Solution on a Page, a business case, a handover pack — are rendered on demand from that one set of modules, so nothing drifts out of sync, and `git log` is the audit trail. The engine is deliberately process-agnostic: design, procurement, incident review and operational handover are all just definitions. Instances can live in a local folder or in an Azure DevOps workspace, where stage advancement is gated on an approved Pull Request.

**Stack:** Node.js 24+, JavaScript, Go templates, Pandoc (WASM + native), flat files in Git, Azure DevOps integration

**Builder:** [Chris Barlow](https://github.com/cgbarlow)

**Links:**
- 🐙 GitHub: [cgbarlow/gantry](https://github.com/cgbarlow/gantry)

---

### Scenia

![Scenia](screenshots/scenia.png)

IT Portfolio Planning & Visualisation.

**Description:** Map initiatives across time, sequence dependencies, track costs, and report on progress. A visual timeline tool for IT portfolio planning with conflict detection, critical path analysis, and budget visualisation.

**Stack:** React, TypeScript, Vite, Tailwind, IndexedDB (Dexie)

**Builder:** [Waylon Kenning](https://kenning.co.nz)

**Links:**
- 🌐 Live: [scenia.website](https://scenia.website)
- 🐙 GitHub: [waylonkenning/scenia](https://github.com/waylonkenning/scenia)

---

## Standards & practice

How this community works, written down so anyone can pick it up. Methods, formats and reference frameworks that hold agent-assisted delivery to the standards established engineering already expects.

---

### ADR (WH(Y) Method)

![ADR](screenshots/adr-why.webp)

An enhanced Architecture Decision Record format for AI-assisted development teams.

**Description:** Addresses structural inconsistency and the conflation of decision rationale with implementation details in existing ADR practice. Provides standardised templates, dependency tracking between decisions, and governance metadata so humans and AI agents can capture and maintain architectural choices with clarity. Language-agnostic and designed to integrate with ADR tooling via options like `adr new --mode=enhanced`.

**Stack:** Markdown specification, language-agnostic templates

**Builder:** [Chris Barlow](https://github.com/cgbarlow)

**Links:**
- 🐙 GitHub: [cgbarlow/adr](https://github.com/cgbarlow/adr)

---

### Protocols

![Protocols](screenshots/protocols.png)

Engineering protocols for Claude Code /plan mode workflows.

**Description:** A curated set of non-negotiable engineering standards for Claude Code's plan mode — covering architecture decision records, specifications, test-driven development, feature branches, changelogs, releases, context management, production readiness, agent teams, dependency hygiene, README accuracy, and DRY (plus conditional Svelte frontend security). Vendor them into a project, add via git submodule/subtree, or symlink locally, then reference as `@protocols.md` in your prompts.

**Stack:** Markdown protocol specifications for Claude Code `/plan` mode

**Builder:** [Chris Barlow](https://github.com/cgbarlow)

**Links:**
- 🐙 GitHub: [cgbarlow/protocols](https://github.com/cgbarlow/protocols)

---

### agentics.is

![agentics.is](screenshots/agentics-is.png)

A reference framework for governed execution of AI agents.

**Description:** Teaches how to build agentic systems where agents do bounded work while a deterministic orchestrator owns scope, policy, verification, audit, and approval. Covers the "agentic software factory" model — supervisor, planner, implementer, and reviewer roles — with concepts, architecture, build guidance, and governance reference material. Frames agent control as an architecture problem rather than a prompt problem, emphasising constrained, reconstructable, and reviewable execution over apparent autonomy.

**Stack:** Reference framework / methodology — concepts, architecture patterns, governance and audit guidance

**Builder:** [Perttu Isotalo](https://github.com/perttu)

**Links:**
- 🌐 Live: [agentics.is](https://agentics.is/)

---

## Agent infrastructure

What the agents run on: harnesses, orchestration, memory, and the inference capability a community owns and runs on its own hardware rather than renting per seat.

---

### OpenExec

![OpenExec](screenshots/openexec.png)

The professional's alternative to "chat-and-hope" AI agents — a deterministic AI operating system for surgical implementation, testing, documentation, and audit compliance.

**Description:** A single-binary orchestration layer that wraps AI CLI tools (Claude Code, Codex, Gemini CLI) or any OpenAI-compatible API (Kimi, Mistral, Ollama, DeepSeek, Together AI) with deterministic infrastructure: a 5-stage blueprint pipeline (gather_context → implement → lint → test → review), task classification and routing, quality gates, checkpointing, a memory system that extracts learning patterns across runs, predictive file loading, and a Claude Code–compatible skills system. Ships with an MCP server, an embedded React/Vite web UI, and a Bubble Tea TUI. Coordinator multi-agent mode lets a frontier model decompose tasks for parallel workers.

**Stack:** Go (single binary), React / Vite (embedded web UI), Bubble Tea (TUI), MCP / JSON-RPC, optional BitNet for local intent classification, MIT licensed

**Builder:** [Perttu Isotalo](https://github.com/perttu)

**Links:**
- 🌐 Live: [openexec.io](https://openexec.io/)
- 🐙 GitHub: [openexec/openexec](https://github.com/openexec/openexec)

---

### Ready for Agent

![Ready for Agent](screenshots/ready-for-agent.png)

Turn ready-labelled GitHub and GitLab issues into reviewed pull requests without babysitting coding agents.

**Description:** A local clanker harness that gives each issue to OpenCode, Codex, Grok Build, or Claude Code in an isolated worktree and drives implementation, review, status checks, and merge. It supports per-repository model selection, human checkpoints, and risk-gated auto-merge while reusing the developer's existing machine, tools, and agent subscriptions.

**Stack:** TypeScript, Effect, Bun, React, TanStack Start, GraphQL Yoga, SQLite / Turso, Nx

**Builder:** [Berend de Boer](https://github.com/berenddeboer)

**Links:**
- 🌐 Package: [ready-for-agent on npm](https://www.npmjs.com/package/ready-for-agent)
- 🐙 GitHub: [berenddeboer/ready-for-agent](https://github.com/berenddeboer/ready-for-agent)

---

### MNEMOS

![MNEMOS](screenshots/mnemos.png)

A containerised, contract-governed memory and retrieval service for AI-native applications.

**Description:** MNEMOS provides a unified, domain-agnostic memory layer featuring TurboQuant 4-bit compression, forensic PostgreSQL audit ledgers, configurable semantic routing tiers, and a conditional Cross-Encoder reranking lane. It abstracts away brittle embeddings and database glue code into a robust REST API and Python SDK, built primarily as an appliance for autonomous agents requiring persistent, scalable cognition.

**Stack:** Python, FastAPI, Qdrant, PostgreSQL, pgvector, Docker, CUDA, BAAI/bge-base

**Builder:** MNEMOS Contributor

**Links:**
- 🐙 GitHub: [ro0TuX777/MNEMOSv2](https://github.com/ro0TuX777/MNEMOSv2)

---

### Foundgine

![Foundgine](screenshots/foundgine.png)

The same rules, applied every time — one shared checkpoint between what an application can do and everything that asks it to, from APIs to AI agents.

**Description:** Business rules copied into each website, API and AI assistant drift apart. With Foundgine you describe entities, relationships and business aliases once, in domain terms kept separate from the database schema. Apps, APIs, GraphQL, workflows and MCP-connected agents then go through the same meaning, validation and permission checks before anything runs. Ambiguous terms prompt a clarification instead of a guess, and agents can request actions but never grant themselves permission. It works with EF Core and JPA rather than replacing them, contains adversarial security test suites run in CI.

**Stack:** C# / .NET 10, Java 27, EF Core, JPA / Hibernate, PostgreSQL, GraphQL, MCP, Temporal; TypeScript, Python and WebAssembly client SDKs; Apache-2.0 licensed

**Builder:** [Foundgine](https://github.com/Foundgine)

**Links:**
- 🌐 Live: [foundgine.io](https://foundgine.io/)
- 🐙 GitHub: [Foundgine/Foundgine](https://github.com/Foundgine/Foundgine)

---

### Chief of Staff Kit

![Chief of Staff Kit](screenshots/chief-of-staff-kit.png)

Build your own chief-of-staff agent: it runs on a loop, bosses your Claude Code sessions around, talks to other people's agents, and only interrupts you when it has to.

**Description:** A GitHub template for an agent that hands work to Claude Code sessions on your machines and never builds anything itself. Each person's memory is kept separate, and a fact moves between memories only when you approve it. Built on Haiyang Li's [khive](https://github.com/ohdearquant/khive) and [lionagi](https://github.com/khive-ai/lionagi).

**Stack:** Claude Code, khive, lionagi, A2A, Docker Compose, Python, Bash; Apache-2.0 licensed

**Builder:** [Chris Barlow](https://github.com/cgbarlow) for [Agentics NZ](https://github.com/agenticsnz)

**Links:**
- 🐙 GitHub: [agenticsnz/chief-of-staff-kit](https://github.com/agenticsnz/chief-of-staff-kit)

---

## Quest-based experiences

Products that use game mechanics to get people to take part and finish. Framing work as a quest rather than a goal changes who joins in and whether they see it through.

---

### Guild Hall

![Guild Hall](screenshots/guild-hall.png)

A quest-based engagement platform that reframes community participation around adventure rather than obligation.

**Description:** Game Masters design quests with objectives, deadlines, and difficulty levels. Community members accept quests from a Bounty Board, submit evidence to complete objectives, and earn points and skill tier progression. Built on the philosophy that "obstacles are expected" on quests, whereas goals frame struggle as failure.

**Stack:** Next.js 15, React 18, TypeScript, Tailwind CSS, shadcn/ui, Supabase, TanStack Query, React Hook Form, Zod, Vitest, Netlify

**Builder:** [Chris Barlow](https://github.com/cgbarlow)

**Links:**
- 🌐 Live: [guildhall.agentics.org.nz](https://guildhall.agentics.org.nz)
- 🐙 GitHub: [cgbarlow/guild-hall](https://github.com/cgbarlow/guild-hall)

---

### Campaign Mode

![Campaign Mode](screenshots/campaign-mode.jpg)

Assemble a party of AI advisors with genuinely different perspectives.

**Description:** A plugin system for Claude Desktop and Claude Code CLI that frames collaborative problem-solving as a quest. Six animal-based agents provide distinct viewpoints while three NPC characters (Gandalf, Guardian, Dragon) offer mentorship, progress evaluation, and adversarial testing — helping surface blind spots and stress-test ideas before they matter. Built on the Six Animals framework with Markdown-based persistence for campaign state.

**Stack:** Claude Desktop / Claude Code plugin, Markdown persistence (`.campaign/quest.md`), CC-BY-SA-4.0

**Builder:** [Chris Barlow](https://github.com/cgbarlow)

**Links:**
- 🐙 GitHub: [cgbarlow/campaign-mode](https://github.com/cgbarlow/campaign-mode)

---

## Experimental / R&D

Open questions, tested with working systems. Each project asks something nobody here knew the answer to, and answers it with something that runs.

---

### Machine Dream

![Machine Dream](screenshots/machine-dream.jpg)

A continuous AI cognition platform that lets models learn from experience and consolidate knowledge across sessions.

**Description:** Uses Sudoku as a research testbed to implement a learning loop where AI plays puzzles, makes mistakes, "dreams" (consolidates experiences into patterns), and improves over time — with no external hints or deterministic fallbacks. Implements the GRASP Loop (Generate → Review → Absorb → Synthesize → Persist) with three clustering algorithms: FastCluster, DeepCluster, and LLMCluster.

**Stack:** TypeScript, Node.js 20+, SQLite, OpenAI-compatible APIs (LM Studio, OpenAI, Anthropic, Ollama, OpenRouter)

**Builder:** [Chris Barlow](https://github.com/cgbarlow)

**Links:**
- 🐙 GitHub: [cgbarlow/machine-dream_AG](https://github.com/cgbarlow/machine-dream_AG)

---

## Side quests

Small self-contained builds that exist and run. Afternoon builds and real tools sit side by side, because how quickly an idea becomes a running thing is worth showing.

---

### InsureScan NZ

![InsureScan NZ](screenshots/insurescan.png)

AI-powered home contents valuation for insurance.

**Description:** Identify, value, and catalog your home contents in minutes with AI. Snap photos of items, get instant NZ pricing with GST included, and export professional PDF inventories for insurance claims.

**Stack:** TBD

**Builder:** [Waylon Kenning](https://kenning.co.nz)

**Links:**
- 🌐 Live: [insurescan.website](https://insurescan.website)

---

### Matariki Stellar Navigator

![Matariki Stellar Navigator](screenshots/matariki.png)

An interactive web experience celebrating Matariki, the Māori New Year.

**Description:** Explore the nine stars of the Matariki cluster through an interactive navigator that pairs traditional stories and cultural significance with a guided star-finding experience. Built with respect for Māori culture and traditions.

**Stack:** JavaScript, HTML, CSS, Netlify

**Builder:** [Chris Barlow](https://github.com/cgbarlow)

**Links:**
- 🌐 Live: [matarikinav.netlify.app](https://matarikinav.netlify.app)
- 🐙 GitHub: [cgbarlow/matariki](https://github.com/cgbarlow/matariki)

---

### Sad Salaryman

![Sad Salaryman](screenshots/sad-salaryman.png)

A gamified object scanning app where you earn "burden" as an unpaid intern.

**Description:** Turn your life into a corporate simulation. Scan everyday objects to earn burden, track your progress through corporate ranks, and climb from Unpaid Intern to Contractor.

**Stack:** TBD

**Builder:** [Waylon Kenning](https://kenning.co.nz)

**Links:**
- 🌐 Live: [sadsalaryman.com](https://sadsalaryman.com)

---

### One-Keyboard Co-op Lab

![One-Keyboard Co-op Lab](screenshots/one-keyboard-coop-lab.png)

A small AI-assisted browser game for testing a co-op control scheme. One player moves a robot while the other holds keys to raise doors and extend a bridge.

**Description:** Hold A, S and D for the doors and bridge while moving and jumping with the arrow keys. The on-screen counter records the most inputs detected at once. Try the same route on two physical keyboards, note any key combination that drops, then use the pencil button to reassign one key and repeat. In a signed-out Chrome test, remapping the first door from A to J left A inactive, and the run finished with five keys held and zero falls. That browser test checks the control logic. Testing on real hardware can reveal combinations a physical keyboard fails to register.

**Stack:** HTML Canvas, JavaScript, AI-assisted development

**Builder:** PlayDrop Team

**Links:**
- 🌐 Live: [Try the one-keyboard co-op exercise](https://www.playdrop.ai/create/learn/make-a-co-op-game-on-one-keyboard#playtest)

---

## Adding Your Project

To add a project to the showcase:

1. Fork this repository
2. Add your entry to the appropriate section using the format below
3. Submit a pull request

### Categories

- **Featured** — Curated highlights, pinned to the top of the gallery. Reserved for projects that exemplify the community; ask a maintainer before adding here.

The rest are themes. Pick the one that describes what the project is *for*, not what it is built with:

- **Re-imagining work** — Tools that change what the work is, not just how fast it gets done.
- **Standards & practice** — How this community works, written down so anyone can pick it up.
- **Agent infrastructure** — What the agents run on: harnesses, orchestration, memory and inference.
- **Quest-based experiences** — Game mechanics that get people to take part and finish.
- **Experimental / R&D** — Open questions, tested with working systems.
- **Side quests** — Small self-contained builds that exist and run.

### Entry Format

```markdown
### Your Project Name

![Your Project Name](screenshots/your-project.png)

One-paragraph description of what it does.

**Description:** A longer description if needed.

**Stack:** Tech stack (e.g. React, Python, Claude API)

**Builder:** Your name or company

**Links:**
- 🌐 Live: https://...
- 🐙 GitHub: https://github.com/...
```

### Screenshot Guidelines

- Max dimensions: 1200px wide
- Format: PNG or JPG
- File name: `{project-name}.png` in the `/screenshots` folder
- Add the image reference right after your project title

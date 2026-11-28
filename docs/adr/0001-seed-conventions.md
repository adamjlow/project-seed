# 0001. Language-neutral seed with OpenSpec and ADRs

- Status: Accepted
- Date: 2026-11-28

## Context

This repository is a seed for new products, which may use any language: a Kotlin Multiplatform app, a
TypeScript web service, and so on. It needs durable conventions before the product or stack is known. It also
needs to stay useful as tools and coding agents change.

## Decision

- **Product first**: `docs/PRODUCT.md` is agreed before a stack is chosen. AGENTS.md has coding agents walk the
  user through it.
- **Stack later**: the application stack is chosen to fit the product and recorded in its own ADR. Until
  then, the repository has no language-specific configuration.
- **Specifications**: [OpenSpec](https://github.com/Fission-AI/OpenSpec) manages behaviour over time.
  `openspec/specs/` holds current behaviour, and every material change is proposed, implemented, then archived.
  The CLI is pinned (`@fission-ai/openspec` 2.2.0) in `tools/`, initialised with its own `init`, and runs with
  telemetry off.
- **Decisions**: ADRs in `docs/adr/`, superseded rather than rewritten.
- **One gate**: `scripts/check` runs locally and in CI. It checks docs and specs now; the stack ADR adds the
  stack's checks to it.
- **Repository tooling uses Node.js 26 LTS**: OpenSpec needs Node.js, and the doc-link check uses it too. The
  tooling lives in `tools/` so the repository root stays free for the application stack.
- **Freshness**: pinned versions, with weekly Dependabot updates.

## Alternatives considered

- **A default stack in the seed** (the first version used TypeScript): most products would start by deleting
  it.
- **Spec files without a tool**: plain Markdown has no validation and no way to propose, merge and archive
  changes.
- **GitHub Spec Kit**: heavier process, with rigid phase gates and a Python setup.

## Consequences

- Every contributor needs Node.js for the repository tooling, even in non-JavaScript projects.
- A fresh copy has no build or test command until the stack ADR exists.
- OpenSpec version bumps are deliberate. After a bump, re-run
  `scripts/openspec init --tools none --scope project --force`.

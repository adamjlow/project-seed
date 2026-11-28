# App seed

A language-neutral starting point for a new product idea. It contains structured docs, a coding-agent guide,
[OpenSpec](https://github.com/Fission-AI/OpenSpec) for behaviour specs, and one quality gate (`scripts/check`)
used both locally and in CI. There's no application code and no stack yet. Both come from the product brief you
write first.

## Start a new app

1. Copy this repository, or select **Use this template** on GitHub.
2. Install Node.js 26 LTS (`nvm use` in `tools/`), then run `npm ci --prefix tools`. This is for the
   repository tooling only. The app can use any stack.
3. Open the repository with your coding agent (Claude Code, Codex, Cursor and others read `AGENTS.md`) and say
   something like _"let's get started"_.

The agent then guides you through three steps:

1. **Product brief**: goal, users, outcomes, first-release scope, non-goals, constraints and open questions, in
   [docs/PRODUCT.md](docs/PRODUCT.md).
2. **Stack**: a proposal that fits the product, for example Kotlin Multiplatform. It is recorded as an ADR and
   set up with build, lint, tests, architecture rules and CI.
3. **First slice**: proposed as an OpenSpec change, built once you agree, then archived into
   `openspec/specs/`.

## Commands

```sh
npm ci --prefix tools        # install the pinned OpenSpec CLI
scripts/check                # docs, specs, and the stack's checks once chosen (same as CI)
scripts/openspec list        # changes in progress (--specs for current capabilities)
```

## What's here

| Path                                         | Purpose                                                       |
| -------------------------------------------- | ------------------------------------------------------------- |
| [AGENTS.md](AGENTS.md)                       | Guided first session, map, OpenSpec workflow, rules           |
| [docs/PRODUCT.md](docs/PRODUCT.md)           | Problem, users, outcomes, scope, open questions               |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Ports-and-adapters layers and dependency rules                |
| [docs/DESIGN.md](docs/DESIGN.md)             | UX principles and accessibility baseline                      |
| [docs/STANDARDS.md](docs/STANDARDS.md)       | Stack checklist, testing, specs, security, definition of done |
| [docs/adr/](docs/adr/README.md)              | Decision records                                              |
| `openspec/`                                  | Current specs and in-progress changes (created by `openspec init`) |
| `scripts/`                                   | `check` (the quality gate) and `openspec` (pinned CLI, no telemetry) |
| `tools/`                                     | Node.js tooling: OpenSpec pin and the doc-link checker        |
| `.github/`                                   | CI (check, audit, gitleaks secret scan) and weekly Dependabot |

`CLAUDE.md` only points to `AGENTS.md`, so every agent reads the same guidance.

## Keeping it current

Versions are pinned and Dependabot proposes weekly updates. The docs describe intent rather than tools, so
they age slowly.

To make CI a required check on GitHub, add a branch rule for `main` that requires the `check` and `security`
jobs. CI never deploys.

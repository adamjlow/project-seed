# AGENTS.md

Guidance for coding agents. People start with [README.md](README.md). Read only what your task needs; each
fact has one canonical home, linked below.

## First, check where the project is

Open [docs/PRODUCT.md](docs/PRODUCT.md) and read its `Status:` line. Then check whether
[docs/adr/](docs/adr/README.md) has an "Application stack" ADR yet.

**1. If PRODUCT.md is `Draft`, the product brief comes first.** Before anything else:

- Tell the user this repository is a fresh seed. Offer to write the product brief together, which takes about
  10 minutes. If they want to do something else first, do it, then remind them once.
- Ask about one section at a time, in order. A section is unfilled while its `<!-- -->` prompt comment is
  still there. If an answer is vague, suggest a concrete version they can accept or edit. "TBD" is valid when
  it's a deliberate decision.
- Write each answer into PRODUCT.md straight away, replacing the placeholder, and delete that section's
  prompt comment. Keep the user's wording and never invent product facts.
- Read the result back as a short summary. Once the user confirms it, change the status line to
  `Status: Agreed (YYYY-MM-DD)`, delete the "Agents:" comment under it, and set the title and intro in
  README.md.

**2. If there is no stack ADR yet, choose the stack next.** Propose a stack that fits PRODUCT.md, using current
LTS or stable versions. Agree it with the user, then record it as the next ADR, covering the items in
[STANDARDS.md § Choosing the application stack](docs/STANDARDS.md#choosing-the-application-stack). Then set
it up: build, formatting, linting, tests, architecture rules, the stack's gate in `scripts/check`, CI
toolchain setup, and Dependabot.

**3. Specify the first slice with OpenSpec.** Propose the smallest end-to-end slice from PRODUCT.md's scope as
an OpenSpec change (see the workflow below). Build it only once the user agrees with the proposal.

After that, propose further work from the top of PRODUCT.md's "Next up" list.

## Where things live

| Need                                               | Canonical source                             |
| -------------------------------------------------- | -------------------------------------------- |
| Problem, users, outcomes, scope, open questions    | [docs/PRODUCT.md](docs/PRODUCT.md)           |
| Current agreed behaviour                           | [openspec/specs/](openspec/specs)            |
| Proposed behaviour changes in progress             | [openspec/changes/](openspec/changes)        |
| Layers, dependency rules, runtime and data flow    | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| UX principles, accessibility, design tokens        | [docs/DESIGN.md](docs/DESIGN.md)             |
| Conventions, testing, security, definition of done | [docs/STANDARDS.md](docs/STANDARDS.md)       |
| Significant decisions and why (including stack)    | [docs/adr/](docs/adr/README.md)              |

## Changing behaviour: OpenSpec workflow

Any change to what users or other systems can observe goes through OpenSpec. Typos, refactors and dependency
bumps don't need it.

1. `scripts/openspec new change <verb-noun>`. Write `proposal.md` (why and what), spec deltas under `specs/`
   (requirements with WHEN/THEN scenarios, describing behaviour rather than code), and `tasks.md`. Use
   `scripts/openspec instructions <artifact> --change <name>` for each artifact's format.
2. Agree the proposal with the user before implementing.
3. Implement with a test for each scenario, ticking off `tasks.md` as you go. Run `scripts/check`.
4. `scripts/openspec archive <name> -y` merges the deltas into `openspec/specs/`. Commit it with the code.

## Ask the user first

- Before changing PRODUCT.md facts or priorities, accepting an ADR, or implementing an OpenSpec proposal.
- Before pushing, merging, deploying, or adding secrets, paid services or external accounts.

## Rules

- Follow the layers in ARCHITECTURE.md; the stack's architecture check enforces them. Don't weaken a rule to
  make code pass. Change the design, or record an ADR.
- Build in thin vertical slices. Don't create empty folders or abstractions ahead of need.
- Never commit secrets. Configuration comes from environment variables, documented in `.env.example`.
- Update a doc only when its canonical fact changes. Link to it; don't copy it.

## Commands

```sh
npm ci --prefix tools     # once: installs the pinned OpenSpec CLI (needs Node.js, see tools/.nvmrc)
scripts/check             # everything CI runs: docs, specs, plus the stack's checks once chosen
scripts/openspec list     # changes in progress; `scripts/openspec list --specs` for capabilities
```

Done means `scripts/check` passes, OpenSpec changes are archived, and the docs that changed are still true.

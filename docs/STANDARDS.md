# Engineering standards

Automated checks enforce what they can; review covers the rest. Passing checks does not prove the docs are
accurate.

## Choosing the application stack

The stack is chosen after PRODUCT.md is agreed, and recorded in an ADR. That ADR covers:

- Language, runtime and platform targets, on current LTS or stable versions. Explain any pinned version.
- The build tool, and the exact commands for setup, run, test and the full gate.
- Formatter, linter and type or static checks. Use the strictest settings that are practical.
- The test framework, how each test kind below is run, and how tests name the spec scenario they cover.
- How the dependency rules in [ARCHITECTURE.md](ARCHITECTURE.md) are enforced, with a negative test.
- The dependency lockfile, the vulnerability audit command, and the Dependabot ecosystem to add.
- Changes to `scripts/check`, `.github/workflows/ci.yml` (toolchain setup) and `.gitignore`.

Then add the stack's conventions to the Code section below.

## Code

- TBD: language conventions from the stack ADR.
- Put code with the capability that owns it. Add an abstraction only when a second real use or a boundary needs
  it.
- Code style is the formatter's and linter's decision. Don't debate it in review.

## Testing

- Every behaviour change needs a test that fails without it. Each OpenSpec scenario has at least one test that
  names it (capability and scenario title), so a missing test can be found by searching for the name.
- Cover invariants and failure paths with a domain unit test, a use-case test, an adapter test, and an
  end-to-end smoke test of the running slice.
- Tests must be deterministic: inject time, randomness and I/O through ports.
- There is no coverage threshold.

## Specifications (OpenSpec)

- `openspec/specs/` is the source of truth for current behaviour. Specs describe what users and systems can
  observe, never implementation details.
- Material behaviour changes go through an OpenSpec change before code. The workflow is in
  [AGENTS.md](../AGENTS.md). Archive the change when the code merges, so specs never drift.
- The CLI is pinned in `tools/package.json`. Always call it through `scripts/openspec`, which turns off
  OpenSpec's default anonymous telemetry.
- AI-tool skills (slash commands) are optional: `scripts/openspec init --tools <ids> --scope project --force`.

## Security

- Validate all external input at the interfaces layer and reject unknown fields.
- Validate configuration once at startup. Never commit `.env` or secrets.
- Log structured events. Never log secrets, tokens or personal data.
- Web UIs set a strict Content-Security-Policy and basic security headers.
- CI runs a gitleaks secret scan. To scan locally:
  `docker run --rm -v "$PWD:/repo" ghcr.io/gitleaks/gitleaks:v8.30.1 git /repo --redact`.
- Dependency vulnerability audits run in CI using the stack's tool. If a high or critical advisory can't be
  fixed yet, record it in an ADR. Include the advisory, why it's acceptable, an owner, and a review date within
  90 days. Don't silently lower the audit level.

## Dependencies

- Pin exact versions and commit lockfiles.
- Dependabot proposes weekly updates. Merge them when `scripts/check` passes.
- Add a dependency only when it removes real complexity. Record significant ones in an ADR.

## Definition of done

- `scripts/check` passes locally and CI is green.
- New behaviour has tests, including failure paths, and its OpenSpec change is archived.
- Docs whose canonical facts changed are updated. Significant decisions have an ADR.

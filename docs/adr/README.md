# Architecture decision records

An ADR records one significant decision: one that is costly to reverse, affects several parts of the system,
or that someone will later ask "why?" about.

Copy the template to `NNNN-short-title.md` with the next number, keep it to about a page, and commit it with
the change. ADRs are history. When a decision changes, write a new ADR marked `Supersedes NNNN` and change only
the old ADR's status line to `Superseded by NNNN`.

```markdown
# NNNN. Title

- Status: Proposed | Accepted | Superseded by NNNN
- Date: YYYY-MM-DD

## Context

What forces and constraints make this decision necessary?

## Decision

What we decided, stated plainly.

## Alternatives considered

Each option and why it was not chosen.

## Consequences

What becomes easier or harder, and any follow-up work.
```

## Index

- [0001. Language-neutral seed with OpenSpec and ADRs](0001-seed-conventions.md)
- 0002. Application stack: written in the first session, once PRODUCT.md is agreed

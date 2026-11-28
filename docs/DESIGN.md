# Design

UX principles, key flows and accessibility. Keep this proportional to the interface. A CLI or API-only product
needs only the principles and an error-message style. Link to design files rather than copying them.

## Principles

- Clarity over decoration: one primary action per screen or command.
- Every action gives visible feedback, including errors that say how to recover.
- Usable with a keyboard alone and with assistive technology.

## Key flows

- TBD. List the few journeys that matter most, once the product brief is agreed.

## Accessibility baseline

For any web UI, target WCAG 2.2 AA:

- Every control has a visible label, and focus is always visible.
- Status and error messages are announced (`aria-live`).
- Text has at least 4.5:1 contrast. Layouts work at 200% zoom.

## Design tokens

TBD. When a UI exists, define colour, spacing, radius and typography as tokens (e.g. CSS custom properties) in
one place, and note the location here.

## Assets

- TBD

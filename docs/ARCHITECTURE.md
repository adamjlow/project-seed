# Architecture

The intended structure and dependency rules. Keep this in step with the code. Record the reason for any change
in an [ADR](adr/README.md).

## System context

TBD. Once the stack and first slice are agreed, describe the runtime pieces, who calls the system, and which
external services it uses.

## Structure: a modular monolith with ports and adapters

These are logical layers. The stack ADR maps them to physical units: folders, packages, or build modules
(e.g. Gradle modules in Kotlin Multiplatform). Create each unit only when the first code for it arrives.

| Layer       | Owns                                                                      |
| ----------- | ------------------------------------------------------------------------- |
| Domain      | Business rules and invariants, per capability. Pure code, no I/O.         |
| Application | Use cases per capability; outbound ports (interfaces); a public API       |
| Adapters    | Implementations of ports: storage, network clients, platform services     |
| Interfaces  | Entry points (HTTP, UI, CLI): input validation, error mapping             |
| Bootstrap   | Configuration, the composition root that wires adapters into use cases    |

## Dependency rules

| From ↓ may use → | Domain                          | Application    | Adapters | Interfaces | Bootstrap |
| ---------------- | ------------------------------- | -------------- | -------- | ---------- | --------- |
| Domain           | own capability; others' public API | no          | no       | no         | no        |
| Application      | public API only                 | yes            | no       | no         | no        |
| Adapters         | public API only                 | ports only     | yes      | no         | no        |
| Interfaces       | no (go through application)     | public API only | no      | yes        | no        |
| Bootstrap        | yes                             | yes            | yes      | yes        | yes       |

- Domains depend on no frameworks, I/O or third-party libraries beyond the language's standard library.
- No circular dependencies between capabilities or layers.
- Enforce these rules automatically, using the mechanism named in the stack ADR. Build-module boundaries are
  the strongest option, because the compiler enforces them. Otherwise use an architecture test tool. Add a
  test proving that a forbidden dependency fails the check.
- If a framework forces an exception, keep it narrow and record it here.

## Runtime and data flow

TBD. Describe it once the first slice exists: the entry point, validation, the use case, the domain rule,
persistence, and how errors are mapped.

## Adding a capability

Agree its behaviour as an OpenSpec change first. Then add its domain and application units with a public API,
adapters for any new ports, an interface entry point, and wiring in bootstrap. Capabilities interact only
through application public APIs. Avoid a shared `utils` dumping ground.

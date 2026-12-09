# XinKit contributor instructions

## Project constraints

- Follow the project requirements in the master XinKit development brief.
- Implement the planned XinKit feature set together when the user requests
  all-at-once work, while preserving the roadmap as documentation.
- Do not author or execute tests unless the user explicitly changes this
  instruction. Existing test scaffolding may remain unused.
- Preserve local-first operation. The only planned external network use in the
  initial release is currency reference-rate retrieval.
- Do not add authentication, analytics, advertising, AI, or backend services.
- Keep feature logic independent of React UI and avoid speculative abstractions.
- Keep sensitive image metadata and generated passwords out of persistence,
  logs, history, and network requests.
- Use Tailwind built-in scales or registered theme tokens; do not use arbitrary
  values or inline styling to bypass the token system.
- Build UI with Tailwind utility classes. Keep custom CSS limited to global
  resets, Tailwind theme tokens, and browser behaviors that utilities cannot
  express.
- Organize code by feature. Keep feature UIs, calculation logic, and I/O in
  focused modules; extract reusable controls and layout into shared components.
- Do not build a monolithic app component or duplicate UI/behavior. Apply KISS,
  DRY, and SOLID while avoiding abstractions without real reuse.
- Follow strict TypeScript, accessible semantic HTML, and existing local style.

## Workflow

Before work, read this file, `README.md`, `docs/ARCHITECTURE.md`,
`docs/ROADMAP.md`, `docs/DECISIONS.md`, and `docs/AGENT_CONTEXT.md`.
Inspect Git status and the relevant source before editing. Keep changes scoped,
run applicable non-test checks, and report anything not verified. Do not stage,
commit, push, create branches, or open pull requests unless explicitly
requested and approved.

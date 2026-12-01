# docs/ — Generated Project Documentation

`docs/` is the agent-generated documentation root for the project. It lives at the project root, next to `ai-base/` and the disposable `static-web-ai-base/` factory.

`ai-base/` is the production-memory layer: `FILE_MAP.md`, `PROJECT_MAP.md`, `PROJECT_PLAN.md`, `SESSION_END_STATE.md`, `USER_DEFAULTS.md`, and `user_defualt_assets/`. Protocols, the router, and the skill library live inside `static-web-ai-base/`. Generated project documents do **not** go into `ai-base/` or into the factory.

Files in `docs/` are derived from the factory templates and shaped by the actual project requirements: copy the structure, then replace placeholders with verified, project-specific content. Template examples are not facts about the project.

- `docs/INDEX.md` — link index of generated artifacts; update it whenever a document is created, moved, approved, or superseded.
- `docs/USER_STORIES.md` — the single source of user needs + acceptance criteria; linked from `ai-base/PROJECT_PLAN.md`.
- `docs/planning/` — stage notes and decisions.
- `docs/ui-ux/` — UI/UX documentation; `docs/ui-ux/directions/` holds historical D1–D3 records and optional D4 when the owner supplies a ready design. `docs/ui-ux/mockups/` retains only the owner-approved D1B3 reference.
- `docs/reviews/` — audit and review outputs.

For exact paths and write rules, see `ai-base/FILE_MAP.md`.

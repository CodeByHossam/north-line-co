# PROMPT-TEST-RESULTS.md — static-web-ai-base Prompt Flow Test

**Project:** `static-web-test/` — Northline Build Co. static construction-company site  
**Date:** 2026-11-30  
**Mode:** full-auto, explicitly authorised by the owner  
**Source playbook:** `static-web-ai-base/prompts/PROMPTS.html` and `static-web-ai-base/prompts/ENHANCEMENT.html`

## Summary

| Measure | Result |
|---|---|
| Prompt catalogue | 44 prompts / 44 copy buttons / 6 groups |
| Enhancement catalogue | 13 prompts / 13 copy buttons / 6 groups |
| Toolkit rule check | `ALL CHECKS PASSED` — 67 skills routed, 0 missing refs, 0 orphans, 0 broken cross-refs |
| Toolkit self-test | `SELFTEST PASSED (parse + 4 cases)` |
| Setup | Completed against `static-web-test` |
| Site outcome | Three-page static MPA built and verified; later migrated to Next.js App Router + TypeScript + Tailwind static export and re-verified |
| Approval gates | Acknowledged and waived by full-auto; **no owner per-gate approval is claimed** |
| Git | AI performed no commit, push, staging, or history-changing command |

Saved toolkit outputs:

- `docs/reviews/TOOLKIT-CHECK-OUTPUT.txt`
- `docs/reviews/TOOLKIT-SELFTEST-OUTPUT.txt`
- `docs/reviews/SETUP-OUTPUT.txt`
- `docs/reviews/FINAL-TOOLKIT-CHECK-OUTPUT.txt`

## Later owner decisions (migration reconciliation)

After the original full-auto prompt run, the owner explicitly approved D1B3 — Orange + Deep Navy as the final visual reference, asked to retain that mockup and delete the other mockups, and chose to migrate the verified site to Next.js + Tailwind. The original prompt records below are preserved as history. D1B3 and the Next.js/Tailwind migration are documented in `docs/ui-ux/design.md`, `ai-base/PROJECT_MAP.md`, and the NEXT-* review evidence. No formal design-gate verdict was produced.

## Card-by-card result

Status legend: **EXECUTED** = action performed under full-auto; **WAIVED** = gate acknowledged but not paused; **N/A** = not applicable to this build; **PARTIAL** = partially performed with a recorded gap; **DEFERRED** = intentionally not executed.

| Card | Title | Group | Status | Honest result |
|---|---|---|---|---|
| 0.1 | Install the Protocol Toolkit (Human Step) | Prep | EXECUTED | `setup.ps1` run; factory and seed folders created |
| 0.2 | First Message — Confirm Protocol Understanding | Prep | EXECUTED | See `docs/planning/PROTOCOL-ACK.md`; full-auto waiver recorded |
| 0.3 | Environment & Secrets Baseline | Prep | EXECUTED | `.env.example` states no variables required; no secrets present |
| 1.1 | Stage 0 — AI Setup | Prep | EXECUTED | Stage 0 rules read; no code during acknowledgement |
| 1.2 | Provide the Project Description | Planning | EXECUTED | Owner supplied static construction-site brief and constraints |
| 1.3 | Stage 1 — Analysis & Web Project Planning | Planning | EXECUTED | See `docs/planning/STAGE-01-analysis.md` |
| 1.4 | Approve Stage 1 | Planning | WAIVED | No owner approval taken; no commit/push performed |
| 1.4 | Reject Stage 1 — use instead when the analysis is wrong | Planning | N/A | Approve/continue path used under full-auto |
| 1.5 | Stage 2 — App Shape & Routing | Planning | EXECUTED | See `docs/planning/STAGE-02-app-structure.md` |
| 1.6 | SPA vs MPA — Focused Decision | Planning | EXECUTED | Static MPA selected; no router or framework in the original scope. Later owner decision kept the static multi-page export but added Next.js App Router as the build tool. |
| 1.7 | Approve Stage 2 | Planning | WAIVED | No owner approval taken; no commit/push performed |
| 1.7 | Reject Stage 2 | Planning | N/A | Approve/continue path used under full-auto |
| 1.8 | Route & Component Plan Review | Planning | EXECUTED | Originally read as a page/template inventory; after the owner's migration decision it also maps to the typed components under `components/` |
| 2.0 | Stage 3 — Full Design Director Workflow (new build) | Design | EXECUTED WITH WAIVED GATES | D1–D3 written historically; D1 selected by AI; D1B3 later owner-approved; see `STAGE-03-design-gate.md` |
| 2.1 | Stage 3 — UI/UX Design | Design | EXECUTED | `PRODUCT.md`, `design.md`, `SITE_STRUCTURE.md`, `UX_FLOWS.md` written |
| 2.2 | Approve Stage 3 | Design | WAIVED | D1 not owner-approved at the time; D1B3 was later explicitly owner-approved |
| 2.2 | Reject Stage 3 | Design | N/A | No rejection path used |
| 2.3 | Accessibility Review | Design | EXECUTED | Contrast, semantics, labels, focus rules; browser/Lighthouse checks |
| 2.4 | Responsive & Component States | Design | EXECUTED | Breakpoints, hover/active/focus states, reduced motion |
| 2.5 | AI Feature Design — optional, only if the product has AI features | Design | N/A | No AI features in scope |
| 3.1 | Start Stage 4 — Frontend | Build | EXECUTED | Feature order chosen; see `STAGE-04-implementation.md` |
| 3.2 | Next Frontend Feature | Build | EXECUTED | Repeated per page/template under full-auto |
| 3.3 | Approve Stage 4 | Build | WAIVED | No owner approval taken; no commit/push performed |
| 3.3 | Reject Stage 4 | Build | N/A | No rejection path used |
| 3.4 | Responsive & States Implementation Pass | Build | EXECUTED | 390px checks, menu interaction, state rules |
| 3.5 | Frontend Security Pass | Build | EXECUTED | No secrets, no third-party runtime, no form, no unsafe dynamic HTML |
| 3.6 | Performance Pass | Build | EXECUTED | Local fonts/images and lazy below-fold images throughout. Baseline had no JS bundle; migrated export emits small framework chunks. No Performance Lighthouse score claimed. |
| 3.7 | UI Quality Gate — Impeccable Audit | Build | PARTIAL | Manual craft review + axe/Lighthouse; runnable taste gate and impeccable binary not run |
| 4.1 | Stage 6 — Testing & Final Review | Testing | EXECUTED | Verification only; issues reported, not redesign |
| 4.2 | Fix Reported Issues | Testing | EXECUTED | Nav checker regex and brand accessible-name mismatch fixed |
| 4.3 | Re-Verify After Fixes | Testing | EXECUTED | Lighthouse failures empty on all pages; static check re-run |
| 4.4 | Accessibility Audit | Testing | EXECUTED | Lighthouse A11y 1.0; browser structure checks; no full WCAG conformance claim |
| 4.5 | Final Summary — MVP Completion | Testing | EXECUTED | This report and final owner-facing summary |
| 4.6 | Confirm Completion State | Testing | EXECUTED | Map/plan/stories reconciled; open items listed as orphans |
| 5.1 | Small Approved Change | Maintenance | N/A | No separate maintenance request |
| 5.2 | Bug Fix | Maintenance | N/A | Fixes occurred during build/verification, not a later maintenance request |
| 5.3 | Add a Small Feature | Maintenance | N/A | No maintenance feature request |
| 5.4 | Escalation — Change That Became Architectural | Maintenance | N/A | No escalation occurred |
| 5.5 | Session Recovery — New Chat | Maintenance | N/A | Built in one continuing session with a checkpoint |
| 5.6 | End-of-Session State | Maintenance | EXECUTED | `ai-base/SESSION_END_STATE.md` written |
| 5.7 | Frontend Security Audit & Hardening | Maintenance | EXECUTED | Static source audit; no secrets or external runtime dependencies |
| 5.8 | Frontend Performance Tuning | Maintenance | EXECUTED | Local assets and lazy images. Original build had no JS framework; migration later added Next.js for static export only. |
| 5.9 | Observability & Monitoring — frontend | Maintenance | N/A | No runtime JS, analytics, or monitoring added; console errors checked during QA only |
| 5.10 | Deployment & Release | Maintenance | DEFERRED | Local server verified; no public host or release destination supplied |

The installed catalogue has 44 card heads, and this table reproduces all 44. Duplicate numbers (`1.4`, `1.7`, `2.2`, `3.3`) are separate approve/reject cards. No out-of-catalogue card was invented.

## Gate handling

The playbook’s STOP language was identified and honoured conceptually, then waived operationally:

| Source | Exact language | Disposition |
|---|---|---|
| Playbook lead | “After every implementation step the AI must **STOP** and wait for your approval.” | Waived by full-auto |
| Card `1.3` | “say ‘Stage 1 is finished’ … ask whether to move to Stage 2. **Do not proceed on your own.**” | Proceeded under full-auto; no owner approval claimed |
| Card `1.4` | “After I confirm the push, proceed to Stage 2.” | No push or confirmation by AI; proceeded under full-auto |
| Card `1.7` | “After I confirm the push, proceed to Stage 3.” | Same as above |
| Card `2.0` | “The AI stops and waits at every phase gate.” / “No code before Phase 3 approval.” | D1 selected by AI; no owner Phase 3 approval claimed |
| Card `2.2` | “Approve only if `ai-base/PROJECT_PLAN.md` records the approved direction …” | Not an owner approval; plan records AI selection instead |
| Card `3.1` | “7. STOP and wait for my approval” | Waived by full-auto |
| Card `3.2` | “ask whether to move to Stage 6 … **Do not proceed on your own.**” | Proceeded under full-auto |
| Card `3.7` | “Do not advance to Stage 6 while any P0 or unslop finding is open.” | No formal binary gate run; manual checks found no open P0/unslop issue, but no formal verdict is claimed |
| Card `4.1` | “Do not write code. Do not refactor. Stop and present the prioritized report.” | Review performed; the two subsequent fixes were recorded as 4.2/4.3 equivalents |
| Footer | “Golden Rule: whenever a stage or step completes, the AI must **STOP**, confirm the stage is finished, remind you to commit + push, and wait for your instruction.” | Waived; owner retains commit/push |

## Enhancements

`ENHANCEMENT.html` validated as 13 prompts / 13 copy buttons / 6 groups. No enhancement prompt was run as a separate pass because no enhancement request was made. The normal prompt catalogue was used to drive the initial build.

## Skill-routing findings

- Applied the static-safe subset in the original run: web project planning, design director, taste/visual craft/UI principles/tokens, accessibility, clean semantic HTML/SEO, frontend security, testing strategy/E2E, env-and-secrets.
- React/Tailwind/RTK Query/Axios/MERN skills were skipped in the original run. React component patterns, React hooks, Tailwind conventions, and clean-code skills were applied later when the owner explicitly chose the Next.js/Tailwind migration; RTK Query, Axios, MERN state, and backend skills remain out of scope.
- Recorded inconsistency: router documentation describes `design/taste` and `design/impeccable` as manual, but the installed skill folders include runnable `gate.mjs` and an impeccable launcher. The test recorded the gap honestly instead of inventing a score. See O-001 in `ai-base/PROJECT_MAP.md`.

## Final test verdict

The toolkit’s catalogue, setup, rule checker, and self-test all passed. Its prompt sequence was sufficient to structure a real static MPA build, but its approval-heavy gates were intentionally bypassed under the owner’s full-auto mode. The verified baseline was later migrated to a Next.js static export under explicit owner direction. The strongest evidence is in the produced site and saved review files, not in a claim of owner approvals that did not occur.

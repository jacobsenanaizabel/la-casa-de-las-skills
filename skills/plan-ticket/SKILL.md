---
name: plan-ticket
description: Turn a task (Jira ticket, issue, exercise statement or README) plus its design (Figma, if available) into a short spec and an implementation plan BEFORE any code is written. Use at the start of every new feature or exercise.
---

# Plan ticket → spec → plan

You do NOT write or edit code in this skill. The output is a spec and a plan that the engineer reviews.

## 1. Gather context
- Read the task source the user points to: Jira ticket (Atlassian MCP if connected), GitHub issue, README or exercise statement (e.g. ENUNCIADO.md).
- If a Figma link is given and the Figma MCP is connected: read the frame, the components it uses and the **design tokens** (colors, spacing, typography). If it is not connected, say so and continue without inventing design values.
- Read the repo's CLAUDE.md / AGENTS.md and look at 1–2 existing components to copy their conventions (folder layout, naming, test style).

## 2. Write the spec (short, in the user's language)
```
## Goal
## Requirements (numbered, testable)
## Edge cases (empty, error, loading, keyboard, long text)
## Accessibility (roles, labels, focus)
## Out of scope
## Done when (which tests pass, what is checked by hand)
## Open questions
```
If something is ambiguous, list it under "Open questions" and ask. Never fill gaps with guesses.

## 3. Write the plan
- Small steps, each one ending in a check (a test that turns green or something visible).
- Order: types and state → happy path → empty/error/loading → keyboard and a11y → refinements.
- Name the files that will change.
- Say which steps are **risky** (auth, shared design-system components, data) so the engineer reviews them more carefully.

## 4. Save
Save the spec and plan to `SPEC.md` (or `docs/specs/<ticket>.md` if the repo has that folder), so it survives context resets and can be referenced later.

Stop and wait for the engineer to approve or correct the plan.

---
name: verify-ui
description: Verify a UI change like a user would — open it in the browser or Storybook with the Playwright MCP, use the keyboard, check states and take screenshots as evidence; optionally compare with Figma tokens. Use after implementing a UI change, before the human review.
---

# Verify UI like a user

Goal: **evidence**, not clicks. Every check ends in "passed", "failed" or "could not verify".

## 0. Preconditions
- The app or Storybook is running (ask the engineer for the URL/command if not obvious: `npm run dev`, `npm run storybook`).
- Playwright MCP connected. If not, say so and list the checks for the engineer to do by hand.

## 1. Plan the checks from the spec
Read `SPEC.md` (or the task) and list 5–10 concrete checks, e.g.:
- the happy path shows X
- empty state shows "No results"
- error state shows an alert
- Tab reaches every control in order; Enter/Escape do what the spec says
- focus is visible

## 2. Run them
- Navigate, interact and **verify outcomes** (visible text, values, roles), not just that a click happened.
- Prefer the accessibility snapshot to find elements; use screenshots as visual evidence.
- Take screenshots of: initial state, each important state, and anything that failed.
- Read the browser console; report errors and warnings.

## 3. Optional: design check (Figma MCP)
If a Figma frame is given and the Figma MCP is connected: compare colors, spacing and typography with the **tokens**, and flag hardcoded values that should be tokens (design-system drift).

## 4. Report
```
| Check | Result | Evidence |
|---|---|---|
## Console errors
## Design drift (if checked)
## Not verified (and why)
```
Do not fix anything in this skill. The engineer decides what to fix.

## Limits (say them out loud)
This is a development-time check. It does not replace deterministic tests in CI (unit tests, Playwright e2e with axe). If a check is important enough to repeat, propose turning it into a real test.

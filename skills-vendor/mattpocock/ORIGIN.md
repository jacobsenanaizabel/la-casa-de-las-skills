# Matt Pocock's skills (vendor)

Unchanged copy of https://github.com/mattpocock/skills, commit `26fa27a` (2026-12-11). MIT license (see `LICENSE`).

Don't edit here: to update, copy again from the source. To change a skill, create your own version in `skills/`.

| Skill | What for | Depends on |
|---|---|---|
| `grill-me` | `/grill-me`: tough interview about a plan before starting | `grilling` |
| `grill-with-docs` | `/grill-with-docs`: the same interview, creating `GLOSSARY.md` and ADRs | `grilling`, `domain-modeling` |
| `grilling` | The interview itself (the agent also uses it on its own) | — |
| `domain-modeling` | Domain glossary and ADRs | — |
| `tdd` | Red → green in vertical slices, tests only at agreed seams | `codebase-design`; hands the refactor off to "the `code-review` skill" (Claude Code has a built-in `/code-review`) |
| `codebase-design` | Vocabulary for deep modules, seams and interfaces | — |
| `diagnosing-bugs` | Debug loop: reproduce → minimize → hypothesize → instrument → fix → regression test | — |
| `improve-codebase-architecture` | Looks for "deepening" opportunities and generates an HTML report | `codebase-design`, `grilling` |
| `handoff` | Summarizes the conversation into a document for another agent to pick up | — |
| `writing-for-agents` | How to write skills and CLAUDE.md | — |

## What was left out and why
- `code-review`: Claude Code already has a built-in `/code-review`.
- `to-spec`, `to-tickets`, `triage`, `wayfinder`, `implement`, `implement-spec`: they depend on `setup-matt-pocock-skills` (a configured issue tracker) and overlap with `plan-ticket`.
- `git-guardrails-claude-code`: this repo already has the `hooks/git-guardrails.mjs` hook.
- `skills/in-progress/*`: still unstable at the source.

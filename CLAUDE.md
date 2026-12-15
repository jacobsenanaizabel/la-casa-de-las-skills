# Engineering home repo

This is the shared "home" repository: skills, hooks, templates and notes used across projects.
Each project has its own short CLAUDE.md with what's local.

## How we work (applies to every project)
- **Spec before code.** For any feature: `plan-ticket` skill → `SPEC.md` → the engineer approves the plan.
- **TDD.** Tests come first and the engineer writes or reviews each one, because that's where the business rules live.
- **Small steps.** Each step ends with something verifiable (a green test or something visible).
- **Commit, push and merge belong to the engineer.** The `git-guardrails` hook blocks the agent on those commands. Only exception: committing in a Sandcastle run with `SANDCASTLE=1`.
- **Before committing:** the engineer reviews the diff. For UI: `verify-ui` skill.
- **AI mistakes become rules.** If the agent gets something architectural wrong, the rule goes into the project's CLAUDE.md or into the skill.

- Language: files in this repo are written in English.

## Projects
List the projects that use this repo here (name, location, purpose). If a project isn't cloned, ask before cloning. Don't explore other repositories without a reason tied to the task.

## What lives here
- `skills/` → installed into `~/.claude/skills` by `scripts/install.sh` (symlinks, so editing here updates everywhere).
- `skills-vendor/mattpocock/` → Matt Pocock's skills, unchanged copy (see `ORIGIN.md`). Don't edit; to change one, create a version in `skills/`. `install.sh` links these too.
- `hooks/` → Claude Code hooks (e.g. `git-guardrails.mjs`).
- `config/` → example `settings.json` and `.mcp.json`.
- `templates/` → short CLAUDE.md for new projects and a SPEC template.
- `wiki/` → decisions and lessons learned.

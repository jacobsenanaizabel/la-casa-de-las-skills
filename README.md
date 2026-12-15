<p align="center">
  <img src="assets/lacasa.png" alt="La Casa de las Skills — un repo para gobernarlos a todos" width="480">
</p>

# La Casa de las Skills — engineering home repo

Inspired by Matt Pocock's "Home Repo": a single place for the skills, hooks, templates and notes an engineer uses in **every** project, so the AI-assisted workflow is the same everywhere and stays under human control.

## Install (once per machine)
Requires: [Claude Code](https://claude.com/claude-code), Git, Node.js 18+ and Bash. On macOS and Linux nothing extra is needed (the default Bash 3.2 on macOS works; `brew install node` if Node is missing). On Windows, use the Git Bash that ships with Git.

```bash
cd ~/projects     # or any folder; the script finds where the repo is
git clone <repo-url>/la-casa-de-las-skills.git
cd la-casa-de-las-skills
bash scripts/install.sh
```
Don't move or delete the folder after installing: the skills in `~/.claude/skills` are links to it. To update: `git pull` (and run `install.sh` again if a new skill came in).

The script:
1. Links `skills/*` and `skills-vendor/*/*` into `~/.claude/skills/`, so each skill becomes `/name` in any project and editing here updates it everywhere. On Windows it uses a junction (`mklink /J`), because Git Bash's `ln -s` copies the folder. It doesn't overwrite skills that already exist, and it warns about links to skills that were removed from this repo. Run it again whenever you add a new skill.
2. Merges the `git-guardrails` hook into `~/.claude/settings.json` (for Bash and PowerShell) with `scripts/add-hook.mjs`, without deleting what's already there and keeping a backup in `settings.json.bak`. If the hook is already there it doesn't add it twice; if the repo moved, it updates the path. Open a new session to load it.
3. Adds the Playwright MCP at user scope (`claude mcp add --scope user`), so every project gets it; it's skipped if it's already there. On Windows it runs `npx` through `cmd /c`. Figma is only printed as an optional command: its MCP needs a paid plan with Dev Mode. Without it, `plan-ticket` and `verify-ui` say so and carry on.

## What's here
| Folder | What |
|---|---|
| `CLAUDE.md` | Working agreements that apply to every project |
| `skills/plan-ticket` | Ticket/README + Figma → `SPEC.md` + plan. Doesn't write code. |
| `skills/verify-ui` | Verifies the UI like a user would, with the Playwright MCP: keyboard, states, screenshots, console. Compares with Figma tokens when possible. |
| `skills-vendor/mattpocock/` | 10 skills by Matt Pocock copied unchanged (MIT): `grill-me`, `grill-with-docs`, `tdd`, `diagnosing-bugs`, `improve-codebase-architecture`, `handoff`, `writing-for-agents` and the ones they use (`grilling`, `domain-modeling`, `codebase-design`). Source, dependencies and what was left out in `ORIGIN.md`. |
| `hooks/git-guardrails.mjs` | Blocks the agent from `git commit`, `git push`, `reset --hard`, `clean -f`, `branch -D`, `gh pr merge`. A person still runs all of them in the terminal. Exception: in a Sandcastle run marked with `SANDCASTLE=1` (`claudeCode("opus", { env: { SANDCASTLE: "1" } })` or in `.sandcastle/.env`), the agent may `git commit`; everything else stays blocked. Tests: `node --test hooks/git-guardrails.test.mjs`. |
| `config/` | Example `settings.json` (hook) and `.mcp.json`, for manual setup (`install.sh` already handles the hook) |
| `scripts/` | `install.sh` (skills + hook + MCPs) and `add-hook.mjs` (merges the hook into `settings.json`) |
| `templates/` | Short CLAUDE.md for a new project and a SPEC template |
| `wiki/decisions.md` | Decisions and lessons learned |

## The flow (the same in every project)
1. `/plan-ticket` → `SPEC.md` → the engineer reviews and corrects the plan.
2. TDD in small steps; the engineer reads every diff.
3. `/verify-ui` on interface changes.
4. The engineer reviews the full diff.
5. **The engineer** commits, pushes and merges.

## New project
Copy `templates/CLAUDE.project.md` to the project root as `CLAUDE.md` and fill in only what's local.

## Before sharing this repo
- No code, names or business rules from employers.
- No keys or tokens (use environment variables).
- Review `wiki/` before publishing.

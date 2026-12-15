# Decisions and lessons learned

## Cheap model in automated runs
In an orchestration (labeled issue → GitHub Action → Claude), set the model explicitly to a small one (Haiku) after token spend grew with no model set.
Verification runs through skills called in the Action on each PR, with no agent in a loop, to save tokens.

## BFF with Federation: modules don't import each other
The AI imported one module inside another, breaking the Federation rule. It was caught in the diff and the rule went into the project's CLAUDE.md.
Lesson: an AI architecture mistake becomes a written rule.

## A QA agent in the browser doesn't replace CI
Playwright MCP + screenshots verify during development. Deterministic tests (unit + e2e with axe) remain the safety net.

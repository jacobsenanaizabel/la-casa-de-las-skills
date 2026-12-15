# <Project name>

General rules: see `<path-to-home-repo>/CLAUDE.md` (fill in where la-casa-de-las-skills is cloned). Only what applies to THIS repo goes here.

## Stack and commands
- Install: `npm install`
- Tests: `npm test`
- Lint/types: `npm run lint` · `npm run typecheck`
- Run: `npm run dev`

## Architecture (rules the agent tends to break)
- <e.g. BFF modules don't import each other>
- <e.g. new components use design-system tokens, never hardcoded colors>

## Don't touch
- <generated folders, deploy configs, etc.>

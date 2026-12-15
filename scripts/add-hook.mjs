#!/usr/bin/env node
// Merges the git-guardrails hook into Claude Code's settings.json without deleting anything.
// Usage: node scripts/add-hook.mjs <path to settings.json> <path to git-guardrails.mjs>
// Safe to run again: if the hook is already there it isn't added twice; if the path changed, it's updated.
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs'

const [settingsPath, hookPath] = process.argv.slice(2)
if (!settingsPath || !hookPath) {
  console.error('Usage: node add-hook.mjs <settings.json> <git-guardrails.mjs>')
  process.exit(1)
}

const MARKER = 'git-guardrails.mjs'
// Bash and PowerShell: on Windows the agent can also run git through PowerShell.
const MATCHER = 'Bash|PowerShell'
const command = `node "${hookPath}"`

let settings = {}
if (existsSync(settingsPath)) {
  try {
    settings = JSON.parse(readFileSync(settingsPath, 'utf8'))
  } catch (err) {
    console.error(`  ERROR   ${settingsPath} is not valid JSON; nothing was changed. (${err.message})`)
    process.exit(1)
  }
}

settings.hooks ??= {}
settings.hooks.PreToolUse ??= []

const existing = settings.hooks.PreToolUse.flatMap((group) =>
  (group.hooks ?? []).filter((h) => h.command?.includes(MARKER)).map((h) => ({ group, h })),
)

if (existing.length > 0) {
  const { group, h } = existing[0]
  if (h.command === command && group.matcher === MATCHER) {
    console.log('  ok      git-guardrails (already in settings.json)')
    process.exit(0)
  }
  h.command = command
  group.matcher = MATCHER
  console.log('  updated git-guardrails (path or matcher changed)')
} else {
  settings.hooks.PreToolUse.push({ matcher: MATCHER, hooks: [{ type: 'command', command }] })
  console.log('  created git-guardrails')
}

if (existsSync(settingsPath)) {
  copyFileSync(settingsPath, `${settingsPath}.bak`)
  console.log(`          previous version backed up to ${settingsPath}.bak`)
}
writeFileSync(settingsPath, `${JSON.stringify(settings, null, 2)}\n`)

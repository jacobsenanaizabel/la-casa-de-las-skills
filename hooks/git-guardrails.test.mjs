// Tests for git-guardrails. Run with: node --test hooks/git-guardrails.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HOOK = fileURLToPath(new URL('./git-guardrails.mjs', import.meta.url));

// Runs the hook the way Claude Code does: JSON on stdin, inherited environment.
function runHook(command, env = {}) {
  const baseEnv = { ...process.env };
  delete baseEnv.SANDCASTLE; // the environment of whoever runs the tests doesn't interfere
  const result = spawnSync(process.execPath, [HOOK], {
    input: JSON.stringify({ tool_name: 'Bash', tool_input: { command } }),
    env: { ...baseEnv, ...env },
    encoding: 'utf8',
  });
  return { blocked: result.status === 2, stderr: result.stderr };
}

test('outside Sandcastle: git commit is blocked', () => {
  assert.equal(runHook('git commit -m "x"').blocked, true);
});

test('outside Sandcastle: a regular git command passes', () => {
  assert.equal(runHook('git status').blocked, false);
});

test('in Sandcastle (SANDCASTLE=1): git commit passes', () => {
  assert.equal(runHook('git commit -m "x"', { SANDCASTLE: '1' }).blocked, false);
});

test('in Sandcastle: git add && git commit passes', () => {
  assert.equal(runHook('git add -A && git commit -m "x"', { SANDCASTLE: '1' }).blocked, false);
});

test('in Sandcastle: git push is still blocked', () => {
  assert.equal(runHook('git push origin main', { SANDCASTLE: '1' }).blocked, true);
});

test('in Sandcastle: commit together with push is still blocked', () => {
  assert.equal(runHook('git commit -m "x" && git push', { SANDCASTLE: '1' }).blocked, true);
});

test('in Sandcastle: reset --hard and gh pr merge are still blocked', () => {
  assert.equal(runHook('git reset --hard HEAD~1', { SANDCASTLE: '1' }).blocked, true);
  assert.equal(runHook('gh pr merge 12', { SANDCASTLE: '1' }).blocked, true);
});

test('only the exact value "1" allows it (SANDCASTLE=0 or empty does not)', () => {
  assert.equal(runHook('git commit -m "x"', { SANDCASTLE: '0' }).blocked, true);
  assert.equal(runHook('git commit -m "x"', { SANDCASTLE: '' }).blocked, true);
});

test('the agent cannot unlock it by prefixing the variable in the command', () => {
  // That only changes git's environment, not the hook's.
  assert.equal(runHook('SANDCASTLE=1 git commit -m "x"').blocked, true);
});

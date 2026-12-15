#!/usr/bin/env node
// PreToolUse hook (Bash/PowerShell): blocks dangerous git commands run by the AGENT.
// You can still run everything in your own terminal. Only the agent is blocked.
// Rule: the engineer is the one who commits, pushes and merges.
import { readFileSync } from 'node:fs';

let input = {};
try {
  input = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  process.exit(0); // no valid input: don't decide anything
}

const command = input?.tool_input?.command ?? '';

// Sandcastle exception: the agent runs alone in a sandbox and needs to commit,
// because the commits are the output of the run. Only commit is allowed; push, merge
// and the rest stay with the engineer (Sandcastle's merge runs on the host, outside the agent).
// The flag comes from Claude Code's environment, which Sandcastle's main file sets:
//   claudeCode("opus", { env: { SANDCASTLE: "1" } })  or  SANDCASTLE=1 in .sandcastle/.env
// The agent can't forge it: `SANDCASTLE=1 git commit` only changes git's environment.
const inSandcastle = process.env.SANDCASTLE === '1';

const rules = [
  { re: /\bgit\s+push\b/, why: 'git push is done by the engineer, not by the agent.' },
  { re: /\bgit\s+commit\b/, why: 'git commit is done by the engineer after reviewing the diff.', sandcastleAllows: true },
  { re: /\bgit\s+reset\s+--hard\b/, why: 'reset --hard destroys work irreversibly.' },
  { re: /\bgit\s+clean\s+-[a-z]*f/, why: 'git clean -f deletes untracked files.' },
  { re: /\bgit\s+branch\s+-D\b/, why: 'force-deleting a branch requires a human decision.' },
  { re: /\bgit\s+checkout\s+--\s+\./, why: 'discards all local changes.' },
  { re: /\bgit\s+restore\s+\.(\s|$)/, why: 'discards all local changes.' },
  { re: /\bgh\s+pr\s+merge\b/, why: 'merging is always done by a human.' },
];

const hit = rules.find((r) => r.re.test(command) && !(inSandcastle && r.sandcastleAllows));
if (hit) {
  process.stderr.write(
    `Blocked by git-guardrails: ${hit.why} Prepare the changes and ask the engineer to review them.\n`,
  );
  process.exit(2); // exit 2 = block and return the reason to the agent
}
process.exit(0);

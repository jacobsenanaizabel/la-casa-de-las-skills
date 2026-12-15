#!/usr/bin/env bash
# Installs this home repo's skills into ~/.claude/skills (links, so editing
# here updates everywhere), merges the hook and adds the Playwright MCP.
# Safe to run again: it doesn't overwrite anything that already exists.
set -euo pipefail

HOME_REPO="$(cd "$(dirname "$0")/.." && pwd -P)"
SKILLS_DIR="$HOME/.claude/skills"
mkdir -p "$SKILLS_DIR"

# On Windows (Git Bash), `ln -s` copies the folder instead of creating a link.
# A junction (mklink /J) is a real folder link and doesn't need admin rights.
link_dir() {
  case "$(uname -s)" in
    MINGW* | MSYS* | CYGWIN*)
      MSYS2_ARG_CONV_EXCL='*' cmd /c mklink /J "$(cygpath -w "$2")" "$(cygpath -w "$1")" >/dev/null
      ;;
    *)
      ln -s "$1" "$2"
      ;;
  esac
}

echo "Home repo: $HOME_REPO"
echo
echo "== Skills =="
# Own skills first: on a name clash, the own skill wins and the vendor one is skipped.
for skill in "$HOME_REPO"/skills/*/ "$HOME_REPO"/skills-vendor/*/*/; do
  skill="${skill%/}"
  [ -f "$skill/SKILL.md" ] || continue
  name="$(basename "$skill")"
  target="$SKILLS_DIR/$name"
  if [ -L "$target" ] && [ "$(cd "$target" 2>/dev/null && pwd -P)" = "$skill" ]; then
    echo "  ok      $name (link already exists)"
  elif [ -L "$target" ]; then
    echo "  SKIPPED $name (a link with this name already points somewhere else: $target)"
  elif [ -e "$target" ]; then
    echo "  SKIPPED $name (a folder with this name already exists at $target; delete or rename it)"
  else
    link_dir "$skill" "$target"
    echo "  created /$name -> $skill"
  fi
done

# Links pointing to skills from this repo that no longer exist (e.g. a renamed skill)
for link in "$SKILLS_DIR"/*; do
  if [ -L "$link" ] && [ ! -e "$link" ]; then
    case "$(readlink "$link")" in
      "$HOME_REPO"/*) echo "  BROKEN  $(basename "$link") (the skill was removed from this repo; delete with: rm \"$link\")" ;;
    esac
  fi
done

echo
echo "== Hook git-guardrails =="
# Absolute path of the hook in this repo (on Windows, C:/... works in Git Bash and PowerShell)
hook_path="$HOME_REPO/hooks/git-guardrails.mjs"
settings_path="$HOME/.claude/settings.json"
case "$(uname -s)" in
  MINGW* | MSYS* | CYGWIN*)
    hook_path="$(cygpath -m "$hook_path")"
    settings_path="$(cygpath -m "$settings_path")"
    ;;
esac
node "$HOME_REPO/scripts/add-hook.mjs" "$settings_path" "$hook_path"
echo "  (applies to every project; open a new Claude Code session to load it)"
echo
echo "== MCPs (user scope, apply to every project) =="
if ! command -v claude >/dev/null 2>&1; then
  echo "  SKIPPED playwright (the claude CLI isn't on PATH; install Claude Code and run this again)"
elif [[ "$(claude mcp get playwright 2>&1 || true)" == *"No MCP server named"* ]]; then
  # On native Windows, npx has to go through cmd /c, or Claude Code can't start it.
  case "$(uname -s)" in
    # MSYS2_ARG_CONV_EXCL stops Git Bash from turning "/c" into the path "C:/".
    MINGW* | MSYS* | CYGWIN*) MSYS2_ARG_CONV_EXCL='*' claude mcp add --scope user playwright -- cmd /c npx @playwright/mcp@latest >/dev/null ;;
    *) claude mcp add --scope user playwright -- npx @playwright/mcp@latest >/dev/null ;;
  esac
  echo "  created playwright (open a new Claude Code session to load it)"
else
  echo "  ok      playwright (already configured)"
fi
echo "  Figma: not installed (needs a paid plan with Dev Mode + the desktop app with the MCP enabled). If you get one:"
echo "  claude mcp add --scope user --transport http figma-desktop http://127.0.0.1:3845/mcp"
echo
echo "Done. Open Claude Code and type / to see the skills."

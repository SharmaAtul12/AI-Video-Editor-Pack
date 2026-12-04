#!/usr/bin/env bash
set -euo pipefail

# Syncs canonical skills from ./skills/ into agent discovery directories:
#   - .agents/skills/ (Antigravity & Codex)
#   - .claude/skills/ (Claude Code)
#   - .kiro/skills/ (Kiro IDE)
# Uses relative symlinks by default; pass --copy to copy files instead.

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CANONICAL_DIR="$REPO_ROOT/skills"
COPY_MODE=0

if [[ "${1:-}" == "--copy" ]]; then
  COPY_MODE=1
fi

if [[ ! -d "$CANONICAL_DIR" ]]; then
  echo "[FAIL] Canonical skills directory not found: $CANONICAL_DIR" >&2
  exit 1
fi

for TARGET_ROOT in "$REPO_ROOT/.agents/skills" "$REPO_ROOT/.claude/skills" "$REPO_ROOT/.kiro/skills"; do
  mkdir -p "$TARGET_ROOT"
  count=0
  for skill_dir in "$CANONICAL_DIR"/*/; do
    skill_name="$(basename "$skill_dir")"
    dest="$TARGET_ROOT/$skill_name"
    rm -rf "$dest"
    if [[ "$COPY_MODE" -eq 1 ]]; then
      cp -R "${skill_dir%/}" "$dest"
    else
      ln -s "../../skills/$skill_name" "$dest"
    fi
    count=$((count + 1))
  done
  mode=$([[ "$COPY_MODE" -eq 1 ]] && echo "copy" || echo "symlink")
  echo "[OK] Synced $count skills -> $TARGET_ROOT ($mode)"
done

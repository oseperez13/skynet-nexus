#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mapfile -d '' sources < <(find . -type f -name '*.php' -not -path './lab/node_modules/*' -not -path './.git/*' -print0)
if ((${#sources[@]} == 0)); then
  echo 'BLOCKED: No application PHP files supplied; zero files is not a passing check.' >&2
  exit 2
fi
command -v php >/dev/null || { echo 'BLOCKED: Install source-compatible PHP first.' >&2; exit 2; }
for source in "${sources[@]}"; do php -l "$source"; done

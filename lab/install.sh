#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export npm_config_cache=/workspace/.npm-cache
npm ci --ignore-scripts --no-audit --no-fund
command -v chromium >/dev/null
node --version
chromium --version

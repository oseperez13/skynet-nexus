#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
printf '%s\n' 'BLOCKED: Existing SKYNET source, PHP requirements, and sanitized schema are missing.' 'Application services are intentionally not started.' >&2
exit 2

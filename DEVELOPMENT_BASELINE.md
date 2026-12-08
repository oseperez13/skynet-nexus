# SKYNET Nexus development baseline

Status: BLOCKED — application source is absent. Inspection date: 2026-12-08.

The configured origin is `oseperez13/skynet-nexus`. Read-only `git ls-remote origin` succeeds but returns no refs. The initial local checkout has an unborn HEAD. Neither AGENTS.md nor FIRST_TASK.md exists. No application PHP, schema, manifests, CI, Classic, NG-05 or NG-06 R2 artifacts were supplied. The lab directory was created during this task and is tooling, not SKYNET.

The user's stated baseline is SKYNET Classic plus independent Nexus NG-05, digital credentials, PWA, accessibility and Dashboard Studio. This statement is a requirement, not a source-verified finding.

## Safety boundary

Do not use production credentials, contact Hostinger's database, send email, payment requests, MQTT commands or RF transmissions. Do not run imported application code until database access and all side effects have been reviewed and redirected to local simulations. Never import a production data dump. Use a sanitized schema and synthetic records only. Preserve all existing functionality; do not merge into main.

## Environment

Verified: Node 24.22.3, npm 11.19.1, Python 3.12.14, Git 2.56.1, curl 8.14.1, zip/unzip, Chromium 156.0.8078.79, Docker daemon 29.9.2. Playwright 1.65.2 is locked in lab/package-lock.json.

PHP and Composer are absent. No application-compatible PHP version can be selected from the empty repository. No test database or synthetic application users have been created: there is no schema or authorization model to target. The managed system package helper is absent; Docker is available as a potential service alternative. PHP extensions, PHPUnit, MariaDB/MySQL and service mocks remain pending source inspection.

## Reproduce the verified portion

Use this checkout directly; each cloud task is already isolated. Do not create a worktree unless explicitly requested.

Run `bash lab/install.sh`, then `bash lab/test.sh`. The browser test starts an ephemeral loopback HTTP fixture, exercises JavaScript in headless Chromium and closes both processes. Browser requests outside that fixture are blocked. It tests tooling only. `bash lab/start.sh` intentionally exits 2 until actual application startup can be configured. `bash lab/php-syntax.sh` fails when source or PHP is absent.

## Required evidence to unblock

Provide the existing source on its actual branch, root agent/task instructions, sanitized schema/migrations, non-secret configuration examples and relevant version pins. For the earlier failure provide NG-06 R2 source/commit, NG-05 recovery commit, affected route/request, sanitized PHP/web-server error logs and relevant runtime versions. No production credentials are required.

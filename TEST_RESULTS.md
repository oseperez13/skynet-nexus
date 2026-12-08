# Test results — 2026-12-08

| Check | Result | Evidence |
| --- | --- | --- |
| GitHub read | Passed | git ls-remote origin exited 0, returned no refs |
| Original source inventory | Blocked | Initial HEAD unborn; no application files |
| Root instructions | Blocked | AGENTS.md and FIRST_TASK.md absent |
| Repeatable dependency install | Passed twice | lab/install.sh; npm ci installed 2 packages from lockfile |
| Browser tooling | Passed twice | Playwright 1.65.2 launched installed Chromium headless; HTTP 200, title assertion, click and JavaScript state assertion passed |
| Browser external requests | Restricted by test | Context allows only its ephemeral loopback origin; service workers blocked |
| PHP syntax | Blocked, exit 2 | lab/php-syntax.sh reports no PHP files, does not pass an empty suite |
| PHP runtime/extensions/Composer/PHPUnit | Not run | PHP requirements/source absent; PHP/Composer absent |
| Database/schema/synthetic role fixtures | Not run | Sanitized schema and role implementation absent |
| Classic/Nexus runtime and authorization | Not run | Application source absent |
| NG-06 R2 HTTP 500 reproduction | Not run | Revision and failing request absent |
| HTTP 500 root cause | Undetermined | Requires failing source, sanitized stack/error logs, runtime/config and reproduction steps |
| Docker daemon | Passed | Explicit managed socket reports 29.9.2 |

No application tests are claimed to pass. No production connections, external emails, MQTT/RF commands or payment requests were made. Package installation used the package registry; browser checks used only an ephemeral local fixture.

Application startup deliberately exits 2 with the missing-source blocker. Future runtime and authorization tests must exercise the real application, including denied/cross-tenant operations, rather than substitute passing fixtures.

## Delivery verification

Foundation committed and pushed to `development/nexus-foundation`. `main` does not exist. GitHub PR creation was attempted and rejected with “Base ref must be a branch”; no PR was created. No main branch was created or modified. Cloud draft `install_script` and `start_skill` were saved; no publication occurred.

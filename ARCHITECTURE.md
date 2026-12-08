# Architecture investigation

No application architecture can be verified from this repository: the remote contains no refs and the checkout initially contained only Git metadata.

| Area | Evidence and status |
| --- | --- |
| PHP entry points, routing, server rewrites | Missing |
| Dependencies and PHP version | Missing manifests, lockfiles and runtime pins |
| Database access, schema and migrations | Missing |
| Authentication/session/password handling | Missing |
| Membership/organization/tenant boundaries | Missing |
| Roles and permission enforcement | Missing |
| Classic, Nexus NG-05, Dashboard Studio | Reported by user; no implementation available |
| Academy, communications, maps, Sentinel, Watchtower, store | Required migration scope; no implementation available |
| Duplicate, obsolete or conflicting application files | Cannot assess; no application files present |

When source arrives, trace every public entry point, include chain, rewrite, API and worker. Record reads/writes, authentication gates, tenant scope, role checks, side effects and external destinations. Identify duplicates by content and call sites; do not delete merely similar files. Reconcile UI visibility with server authorization, session regeneration, CSRF and ownership checks. Determine actual membership states and role semantics before constructing fixtures.

The lab directory contains only isolated development tooling. It does not replace or implement application modules.

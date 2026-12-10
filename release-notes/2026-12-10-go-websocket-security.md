---
category: security
audience: operators
area: dependencies
action: Upgrade Go SDK consumers to Go 1.26 or newer.
breaking: true
---
Security hardening for the Go SDK and routine audits:

- Replaced `math/rand` WebSocket frame masks with `crypto/rand` using the upstream fix.
- Requires Go 1.26 to use patched `golang.org/x/net`; SDK consumers must upgrade.
- Added reachable-code `govulncheck` and daily Rust, Go, npm, Python, source, deployment, and dual-architecture image audits.

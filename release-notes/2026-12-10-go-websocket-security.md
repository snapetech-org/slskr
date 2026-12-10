---
category: security
audience: users
area: dependencies
action: none
breaking: true
---
Security hardening for the Go SDK:

- Updated Gorilla WebSocket to the upstream cryptographic mask-key fix, replacing `math/rand` with `crypto/rand` for client frames.
- Updated `golang.org/x/net` to v0.62.0 to clear its high severity advisories; the Go SDK minimum is now Go 1.26.
- Added `govulncheck` to routine Go SDK validation and a daily hosted security audit across Rust, Go, JavaScript, Python, source, deployment files, and both published GHCR architectures. Pinned Semgrep CE and Trivy scanners to their current releases at audit time.

No release artifact generated in this change.

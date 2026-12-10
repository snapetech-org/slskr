# Security scanning

Run `./scripts/security-scan-local.sh` to scan this checkout locally. Semgrep Community Edition uses the free `p/default` community rules with metrics disabled; the source stays on the machine. The rule pack is fetched from the public Semgrep Registry when it is missing or refreshed, so the first scan needs network access. For a disconnected run, set `SEMGREP_CONFIG` to a local rules directory and `SEMGREP_OFFLINE=1` after caching the Semgrep package.

Semgrep runs on supported source and security configuration. It defaults to two worker jobs for memory-limited environments; set `SEMGREP_JOBS` to change that. Trivy selects `secret` for source/config, `vuln` when dependency manifests or lockfiles are present, and `misconfig` for container, workflow, Kubernetes, Helm, or Terraform files.

The scanner discovers inputs from Git's tracked and non-ignored file list, so scan selection does not depend on optional tools being installed. Trivy skips local `.local` task evidence along with build outputs and dependency-install directories; those files are not part of the repository's release surface.

The installed pre-commit hook runs Semgrep on staged source/config files; Trivy runs during full local scans and any configured CI workflow.

`.github/workflows/security-audit.yml` runs the complete dependency, source, and published-container audit daily and supports manual dispatch. It checks RustSec, Go vulnerability reachability, all three npm lockfiles, Python requirements, source/config secrets, dependency manifests, deployment configuration, and both current public GHCR image architectures. It uses public GitHub-hosted runners with read-only repository permissions and no secrets.

The stable release publisher also scans each versioned GHCR image architecture for fixable Medium-or-higher vulnerabilities before mirroring the release to Docker Hub.

The ordinary CI SDK gate also runs pinned `govulncheck` against the Go client. Its module baseline is Go 1.26 to retain fixes in `golang.org/x/net`; use the current patched Go toolchain when building the client. The daily workflow provides a fresh advisory-database check even when no source changes or dependency update PRs arrive.

Scans report findings without failing by default so existing findings can be triaged. Set `SEMGREP_FAIL_ON_FINDINGS=1` or `TRIVY_EXIT_CODE=1` to make a local scan fail on findings. Trivy downloads its vulnerability and check databases automatically; use `TRIVY_OFFLINE=1` only after those databases are cached. The default timeout is 20 minutes for slow first downloads; set `TRIVY_TIMEOUT` to change it.

Run `./scripts/update-security-tools.sh` to refresh the local Semgrep package cache, pull the current Semgrep fallback image, and refresh Trivy's database. The standalone Semgrep and Trivy workflows are manually dispatched on `main`; the release gate and scheduled audit also run the pinned scanner images in required mode.

`govulncheck` reports vulnerabilities reachable through the Go program's call graph. Its module-only mode can also list findings in packages that are present in a required module but not called by this client; review those separately before changing the Go SDK's minimum toolchain or adding overrides.

Semgrep uses the POSIX I/O backend by default for compatibility with restricted Linux runners. Set `SEMGREP_EIO_BACKEND` only if your runner needs a different backend.

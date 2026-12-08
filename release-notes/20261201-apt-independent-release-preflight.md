---
category: fixed
audience: operators
area: release-pipeline
action: none
breaking: false
---
When ripgrep is missing on a hosted runner, release preflight now installs a pinned version using the runner's Rust toolchain instead of depending on Ubuntu package mirrors.

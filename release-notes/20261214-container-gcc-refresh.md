---
category: security
audience: operators
area: container-publishing
action: Update the container image to v0.2.109.
breaking: false
---
Release container builds pull the current Ubuntu base and apply available package updates. This rebuild addresses CVE-2026-102010 in gcc-14-base, libgcc-s1, and libstdc++6. Both image architectures remain subject to the vulnerability scan in each registry.

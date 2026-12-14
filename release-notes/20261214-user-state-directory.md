---
category: fixed
audience: users, operators
area: configuration
action: If your user config sets app.state_dir to /var/lib/slskr and startup fails with permission denied, remove that setting.
breaking: false
---
The example TOML now uses the per-user state directory by default. System service packages continue to use /var/lib/slskr through their service environment. Startup errors identify the controller YAML path the daemon could not inspect.

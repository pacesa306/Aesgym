---
name: PWA cache behavior
description: Cache invalidation considerations for shell and navigation changes in the gym website.
---

When changing persistent navigation or removing a component, account for previously installed service workers and cached app shells; otherwise users may continue seeing the removed UI after a successful source update.

**Why:** The removed share menu continued to appear because an older installed-app shell was still being served from cache.

**How to apply:** For future shell-level UI changes, verify the service-worker lifecycle and cache headers, then validate both the source bundle and a clean/reloaded app session.
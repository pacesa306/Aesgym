---
name: Store image validation
description: Durable guidance for keeping the gym catalog free of broken product images.
---

Product catalog data can outlive the image files it references, especially when product assets are reorganized by category. Validate every catalog image path against the public asset tree before shipping, and use a visible fallback for runtime failures.

**Why:** A stale catalog contained many plausible-looking paths for images that were no longer present, causing broken photos across the storefront, search results, cart, gifts, and branch highlights.

**How to apply:** When adding or renaming store assets, run a source-reference versus public-file check and keep all storefront image surfaces on the same safe-image behavior.
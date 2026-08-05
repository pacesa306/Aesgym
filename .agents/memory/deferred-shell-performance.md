---
name: Deferred shell performance
description: Performance boundary for the gym website's first render and intro experience.
---

Keep the intro and the first visible route as the critical rendering path; defer non-critical shell modules and below-the-fold media until the browser has an idle frame, while preserving the original DOM order once mounted.

**Why:** The intro is the site's first impression, and loading navigation/footer code and gallery media at the same time adds avoidable work before the page is usable.

**How to apply:** Do not defer or remove the intro, hero poster, audio behavior, or visible animations. When deferring shell pieces, render each exactly once in its original position relative to the main content.

The hero MP4 is the dominant media cost on the home route. Its request must wait until the intro completes on a first visit, and the production deployment must cache static media; the Vite development server intentionally sends `no-store`, so preview timings are not representative of the published site.
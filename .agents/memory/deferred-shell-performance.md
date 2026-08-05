---
name: Deferred shell performance
description: Performance boundary for the gym website's first render and intro experience.
---

Keep the intro and the first visible route as the critical rendering path; defer non-critical shell modules and below-the-fold media until the browser has an idle frame, while preserving the original DOM order once mounted. The home hero video is an explicit exception when autoplay is required: keep its source present on the initial render.

**Why:** The intro is the site's first impression, and loading navigation/footer code and gallery media at the same time adds avoidable work before the page is usable.

**How to apply:** Do not defer or remove the intro, hero poster, audio behavior, or visible animations. When deferring shell pieces, render each exactly once in its original position relative to the main content. For autoplay hero requirements, use a directly connected video source and retain the poster as fallback.

The hero MP4 is the dominant media cost on the home route, but mobile autoplay requirements take priority over deferring its request. The production deployment must cache static media; the Vite development server intentionally sends `no-store`, so preview timings are not representative of the published site.
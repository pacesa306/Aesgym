---
name: Deferred shell performance
description: Performance boundary for the gym website's first render and intro experience.
---

Keep the intro and the first visible route as the critical rendering path; defer non-critical shell modules and below-the-fold media until the browser has an idle frame, while preserving the original DOM order once mounted. The home hero video is an explicit exception when autoplay is required: keep its source present on the initial render.

**Why:** The intro is the site's first impression, and loading navigation/footer code and gallery media at the same time adds avoidable work before the page is usable.

**How to apply:** Do not defer or remove the intro, hero poster, audio behavior, or visible animations. When deferring shell pieces, render each exactly once in its original position relative to the main content. For autoplay hero requirements, use a directly connected video source and retain the poster as fallback.

The hero MP4 is the dominant media cost on the home route, but mobile autoplay requirements take priority over deferring its request. The production deployment must cache static media; the Vite development server intentionally sends `no-store`, so preview timings are not representative of the published site.

The document shell must paint the app background before JavaScript loads; nonessential audio should not be preloaded during first paint, and the hero video should request metadata first while keeping autoplay attributes intact.

**Why:** On slower mobile connections, a white browser surface and competing audio/video downloads made the first impression appear stalled even though the app was still booting.

**How to apply:** Keep an inline dark body background in the HTML shell, remove standalone audio preloads, use `preload="none"` for the background audio, and `preload="metadata"` for the hero video unless a product requirement explicitly prioritizes immediate video frames.

Artifact previews can briefly return HTTP 502 while managed services restart; verify the frontend root and `/api/healthz` after startup before treating it as an application failure.

**Why:** The mobile error screen appeared during workflow startup, but repeated requests returned normally once the frontend and API ports were ready.

**How to apply:** Restart the exact managed workflow, wait for its port and API health check, then retry the preview instead of changing frontend code for a transient proxy error.
# OWLERT Visual Source of Truth

**Status:** LOCKED — do not redesign, reinterpret, recolor, simplify, or replace.
**Authoritative reference:** the user-provided Library file `OWLERT website and API monitoring.html` (uploaded 2026-12-26).

## Exact visual identity

- Preserve the reference's original design and visual hierarchy.
- Dark theme tokens: background `#090D10`, cards `#141B20`, borders `#2A343B`, primary text `#F2F5F3`, muted text `#9DA9AF`, lime accent `#B6E86B`, teal accent `#62D9C8`.
- Preserve its existing light-mode tokens and `data-theme` behavior.
- Preserve Geist typography, layout widths, responsive breakpoints, spacing, card geometry, glass effects, glow treatment, gradients, and shadows.
- Preserve the sticky glass navigation and its existing labels and ordering.
- Preserve the full-screen starfield/warp opening sequence, text timing, Skip control, and reduced-motion behavior.
- Preserve the hero's two-column desktop composition and stacked mobile composition.
- Preserve the interactive, draggable 3D globe, sample-region selector controls, labels, and visual effects.
- Preserve scroll-reveal/type-in effects, cards, dashboard preview, feature sections, status preview, documentation, pricing preview, and footer.
- Preserve all existing copy, labels, section order, and responsive behavior unless the owner explicitly authorizes a content change.

## Implementation contract

1. Treat the uploaded HTML as the pixel/interaction reference. Do not introduce a new design system.
2. Port the reference into the existing OWLERT application incrementally; do not replace the repository wholesale.
3. Keep the current application framework and working account/monitor integration. Connect the existing UI elements to real services without changing their appearance.
4. Keep demo data explicitly labelled as sample. Never show sample globe readings, dashboard metrics, incidents, or pricing as live/customer data.
5. Any live data must be sourced from verified OWLERT backend responses. If a source is unavailable, show a clear unavailable/empty state using the existing visual language.
6. Keep authentication, monitor creation, dashboard routing, and logout functional. Do not remove these to make the reference markup fit.
7. Do not expose service-role credentials or add client-side privileged access.
8. Preserve accessibility, keyboard interaction, reduced-motion support, and mobile touch behavior.
9. Do not claim the reference has been fully implemented until visual comparison, functional tests, responsive checks, and runtime verification pass.

## Known integration difference

The current repository's `public/owlert.html`, `public/owlert.css`, and `public/owlert.js` use an earlier Midnight Ember / orange-gold presentation and a different navigation/content structure. The supplied reference is the new locked source of truth. The next implementation work must map the reference's sections and controls onto the existing Supabase-backed auth and monitor behavior, rather than carrying the old theme forward or discarding working backend behavior.

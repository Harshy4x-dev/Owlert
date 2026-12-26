# OWLERT Visual Identity — Locked Reference

**Status:** Approved visual source of truth (2026-12-26)  
**Reference asset:** `OWLERT website and API monitoring.html` supplied by the product owner.  
**Implementation rule:** Reproduce the reference as supplied. Do not redesign, reinterpret, recolour, simplify, rearrange, or substitute visual components.

This document supersedes the earlier OWLERT Gold Wing / Midnight Ember visual-direction note in the technical blueprint wherever the two conflict. Product engineering requirements remain unchanged.

## 1. Brand expression

**Primary line:** “Every signal. Every second. Nothing hidden.”  
**Brand:** OWLERT  
**Product message:** “See the signal. Understand the system.”  
**Supporting message:** Monitor websites and APIs, understand incidents, and improve reliability.

## 2. Locked visual characteristics

- Dark charcoal / near-black base, with the supplied light-mode counterpart.
- Lime-green and teal accents; retain the exact supplied CSS values and contrast behavior.
- Geist typography and the original type scale, spacing, section rhythm, radii, borders, shadows, and glass treatments.
- The original navigation labels and ordering: Home, Product, Dashboard, Status, Pricing, Docs, Sign in, plus Theme.
- The animated opening sequence with starfield/warp canvas, the four text beats, and Skip control.
- The interactive 3D globe, orbit paths, city markers, response readings, and sample AI insight panel.
- The supplied landing-page section order, content hierarchy, cards, dashboard preview, status/incident examples, documentation, pricing, and closing statement.
- Preserve responsive behavior, reduced-motion handling, keyboard/accessibility semantics, and the light/dark theme control.

The source HTML is the authority for precise values and implementation details. Do not approximate those values from screenshots or summaries.

## 3. Functional integration without visual redesign

The supplied HTML is a visual prototype. Its sample values, simulated regional checks, local-storage trial flow, sample incidents, and illustrative AI text are not live services.

When connecting real functionality:
- Keep layout, visible copy, styling, motion, component placement, and navigation unchanged unless the owner explicitly approves a change.
- Replace sample values only with verified OWLERT data, and retain clear sample/illustrative labels wherever data remains simulated.
- Do not display fabricated uptime, response times, incidents, AI findings, or regional coverage as real.
- Keep the 3D globe and its visual behavior; feed it real regional observations only when OWLERT actually collects those observations. Until then, clearly label it as a simulation.
- Connect account and monitor actions to secure OWLERT services without exposing service-role credentials in browser code.
- Do not treat localStorage as account, billing, or monitoring persistence.
- Preserve the source's explicit preview disclosures until accounts, monitoring, alerts, and pricing are genuinely available.
- Keep theme selection functional and persistent only through an appropriate, privacy-conscious preference mechanism; do not let persistence change the design.

## 4. Integration sequence

1. Preserve the supplied source as an immutable reference and compare every implementation change against it.
2. Map each visible section and interaction to the existing OWLERT routes, scripts, database records, and service capabilities.
3. Integrate in small increments, retaining a known-good rollback point.
4. Test desktop, mobile, keyboard navigation, reduced-motion mode, both themes, and all navigation/interactive states.
5. Verify real account, monitor, incident, alert, and dashboard behavior independently of visual checks.
6. Do not call the theme integrated or production-ready until visual comparison and functional tests pass.

## 5. Scope guard

This approval locks the visual experience; it does not authorize changing infrastructure, migrating databases, activating billing, enabling customer monitoring, or deploying unverified backend behavior. Those remain governed by the OWLERT technical blueprint and explicit cost/security approvals.

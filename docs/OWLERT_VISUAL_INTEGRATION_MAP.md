# OWLERT Visual Integration Map

**Reference:** `OWLERT website and API monitoring.html` in the user's Library.  
**Authority:** `docs/OWLERT_VISUAL_IDENTITY.md`.  
**Purpose:** Integrate the approved reference into the existing application without losing working OWLERT functionality.

## Current implementation facts

- `app/page.tsx` redirects to `/owlert.html`.
- `public/owlert.html` currently contains a different landing/dashboard structure and loads `owlert.css`, `owlert.js`, and `owlert-auth.js`.
- `public/owlert-auth.js` currently provides Supabase email/password authentication, session handling, owner-scoped monitor reads, and monitor creation.
- `workers/monitor-engine.js` has an early scheduled monitoring implementation, but the deployed Cloudflare worker has not been configured with verified Cron, secrets, and bindings.
- The supplied visual reference is a self-contained HTML prototype. Its globe readings, dashboard metrics, incident timeline, sample AI explanation, and local-storage trial/monitor flow are illustrative, not live.
- The reference includes its own inline styles and scripts. Replacing the current page verbatim would remove the current Supabase auth integration and substitute a local-storage demo flow. Therefore, do not overwrite the working page with the prototype as a one-step copy.

## Section and interaction mapping

| Reference element | Existing OWLERT capability / integration target | Required treatment |
|---|---|---|
| Opening starfield and four-line brand sequence | Static visual experience | Preserve supplied animation and Skip behavior; honor reduced-motion preference. |
| Header, navigation, Theme control | Existing hash navigation and theme state | Keep the exact reference labels/order and route behavior; theme must retain the supplied light/dark appearance. |
| Hero headline and globe | Current prototype globe uses simulated six-city readings | Keep globe geometry, animation, labels and interaction. Clearly label simulation until real regional checks exist. |
| Hero status, response and uptime values | `owlert_checks`, monitor state and derived uptime | Replace only with server-derived, time-windowed values after the monitoring pipeline is verified. No hardcoded production metrics. |
| Start monitoring / trial form | Existing Supabase Auth and monitor creation | Preserve secure auth and owner-bound database writes. Do not use the reference's localStorage-only account flow. Keep preview disclosure until signup/trial is actually enabled. |
| Dashboard / monitor list | `owlert_monitors`, `owlert_checks`, `owlert_incidents` | Use authenticated, owner-scoped data. Keep demo labels for any illustrative rows. |
| Endpoint monitoring / response charts / uptime history | Monitor configuration and persisted check history | Display real data only after check scheduling, persistence, retention and aggregation are verified. |
| Incident detection / timeline | `owlert_incidents` and verified check sequence | Use real incident lifecycle events; do not render the sample timeline as a real incident. |
| AI investigation | Future OWLERT Intelligence capability | Keep sample insight explicitly labelled. Connect only to evidence-grounded analysis once available. |
| Email alerts | Resend + notification preferences | Show delivery state only after provider response is checked and alert deduplication is implemented. |
| Product pillars | OWLERT roadmap | Preserve exact names and planned labels; do not imply planned modules are launched. |
| Public status page | Future OWLERT Status capability | Clearly mark as sample until public status data is backed by real monitor state. |
| Documentation and pricing | Product documentation and approved commercial configuration | Keep draft/preview labels until pricing and plans are approved for launch. |
| Sign in | Supabase Auth | Keep actual authentication; never ask users to enter real credentials in a fake preview form. |

## Integration guardrails

1. Do not replace `public/owlert.html`, `public/owlert.css`, or `public/owlert-auth.js` until the new page has equivalent auth, session, monitor and accessibility behavior.
2. Port the reference structure and exact design tokens deliberately; do not apply its CSS blindly to the existing DOM.
3. Keep backend calls out of presentation-only code where possible; do not expose Supabase service-role or Resend secrets in browser code.
4. Use explicit loading, empty, error, sample and live states. A blank chart or missing record must not silently become a fabricated metric.
5. Add regression tests for signup/login/logout, session refresh, monitor creation, owner isolation, navigation, theme switching, reduced motion and mobile layout.
6. Keep the old page recoverable until visual and functional acceptance tests pass.

## Current blocker separation

The visual integration can proceed without choosing the final database project. Production data migration, enabling real customer checks, and configuring production secrets remain blocked on the separate database/environment decision and the SSRF-safe monitoring design.

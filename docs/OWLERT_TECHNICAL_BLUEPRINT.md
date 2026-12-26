# OWLERT Technical Blueprint

**Product:** OWLERT  
**Mission:** Build with AI. Trust with OWLERT.  
**Status:** Initial engineering audit completed; production-readiness blockers identified.  
**Initial product:** OWLERT Core  
**Long-term direction:** Reliability, observability, security, software quality intelligence, and controlled self-healing for AI-built and traditionally developed software.

## 1. Product definition

OWLERT is an independent SaaS platform that helps developers and businesses inspect, test, monitor, understand, protect, and repair software. It must address the common failure modes of vibe coding without claiming that any scanner can detect every possible defect.

The product promise is evidence-based: identify what is wrong, show why it matters, explain the evidence, propose a safe repair, and verify the result.

### Product capabilities

- **OWLERT Monitor:** HTTP/HTTPS availability, response validation, latency, history, incidents, alerts.
- **OWLERT Observability:** metrics, logs, traces, performance and system health.
- **OWLERT Intelligence:** evidence-grounded investigation, anomaly explanation and recommendations using Gemini.
- **OWLERT Protect:** security findings, risk detection and protection guidance.
- **OWLERT Synthetic:** automated endpoint, browser and user-journey testing.
- **OWLERT Teams:** workspaces, roles, collaboration and agency/client management.
- **OWLERT Status:** public status pages, incident communication and reliability reporting.
- **OWLERT VibeCheck:** repository and application quality inspection for AI-built and traditionally developed software.
- **OWLERT Quality Intelligence:** code, architecture, functionality, security, database, integration, UX, performance and deployment analysis.
- **OWLERT Pro Self-Healing Autopilot:** hybrid remediation. Pre-authorized low-risk actions can execute automatically; sensitive or high-impact production changes require explicit human approval.

VibeCheck and Quality Intelligence are cross-cutting capabilities. Autopilot is a controlled remediation layer, not unrestricted AI access to customer infrastructure.

## 2. Product quality coverage

OWLERT should inspect and test:

1. Code quality, architecture, maintainability, dependencies and technical debt.
2. Frontend functionality, dead controls, navigation, responsive layouts and accessibility.
3. Backend business logic, validation, API behavior and error handling.
4. Database schema, relationships, query behavior, access policies and tenant isolation.
5. Authentication, authorization, sessions and account recovery.
6. Security vulnerabilities, exposed secrets, injection risks and unsafe configuration.
7. Third-party integrations, payment/email/AI providers and webhook behavior.
8. Performance, resource use, slow queries and load behavior.
9. Build, deployment, environment configuration and runtime failures.
10. Product completeness, placeholder features, fake metrics and incomplete workflows.
11. AI-generated code assumptions, unsupported APIs and unverified changes.
12. Production regressions, incidents and verified recovery.

Findings must include severity, affected component, reproducible evidence where possible, confidence/limitations, impact and suggested next steps. Do not invent test results, scores, uptime or successful repairs.

## 3. Autopilot safety contract

Hybrid autonomy is the approved Pro behavior.

- Observe and diagnose automatically.
- Produce a repair plan with evidence, affected files/resources, risk, proposed diff and test plan.
- Execute only customer-preapproved, narrowly scoped low-risk actions.
- Require explicit approval for sensitive, destructive, security-critical or high-impact production changes.
- Prefer isolated branches, staging environments and reversible changes.
- Require relevant automated tests and policy checks before deployment.
- Use backups/recovery points where appropriate.
- Enforce least-privilege, scoped, encrypted and revocable credentials.
- Bound retries and prevent repair loops.
- Provide emergency stop, audit trail, rollback and post-deployment verification.
- A repair is not complete until the actual deployed behavior is checked.
- Never change or delete customer data, credentials, access controls or production infrastructure outside the approved policy.

## 4. Target architecture

### Application
- Existing repository: `Harshy4x-dev/Owlert`.
- Existing framework: Next.js 15, React 19, TypeScript and Tailwind CSS.
- Preserve the user's locked visual source of truth: `docs/OWLERT_VISUAL_SOURCE_OF_TRUTH.md`, based on the uploaded `OWLERT website and API monitoring.html`. Do not redesign, recolor, reinterpret, simplify, or replace its layout, typography, spacing, dark/light themes, starfield opening, interactive 3D globe, glass effects, navigation, section order, or responsive behavior. Integrate backend functionality into that interface incrementally; keep all sample data explicitly labelled.

### Backend and monitoring
- Cloudflare Workers are the proposed execution platform for monitoring jobs and backend services.
- Scheduled triggers must be configured and verified, not merely implemented in source code.
- Use queues/workflows only when their durable execution and retry requirements justify them.
- Keep customer-facing API operations authenticated, authorized, rate-limited and auditable.

### Database and authentication
- Supabase PostgreSQL and Auth are the selected database/authentication technology.
- Target production architecture is a dedicated OWLERT Supabase project, separate from PAXORA-Command-Center.
- Existing OWLERT tables currently reside in the shared PAXORA-Command-Center project. Treat this as existing development state, not the desired final production isolation boundary.
- Plan a controlled schema migration and data/identity strategy before switching environments. Do not delete or modify the existing shared tables during migration planning.
- Enforce tenant isolation with RLS and server-side authorization. Never expose service-role credentials to the browser.

### AI and email
- Gemini is the selected AI provider for evidence-grounded diagnostics.
- Resend is the selected transactional email provider.
- Keep provider keys in server-side secrets. Use graceful failures, usage limits and auditable delivery results.

### Hosting
- The repository currently contains a Next.js app. Confirm the actual production hosting and deployment pipeline before changing hosting architecture.
- Cloudflare Workers and Vercel/other hosting responsibilities must be explicit; avoid duplicating the same backend responsibility across platforms.

## 5. Critical security design: outbound monitoring and SSRF

Customer-supplied URLs are untrusted input. The current worker's hostname checks are insufficient as a production SSRF defense.

Before customer-facing production monitoring:

- Validate URL scheme, hostname, credentials, ports and canonicalized IP literals.
- Reject loopback, private, link-local, multicast, reserved, IPv4-mapped IPv6 and cloud metadata destinations.
- Validate all A/AAAA answers and handle mixed public/private answer sets safely.
- Prevent DNS rebinding by ensuring the destination validated is the destination actually connected to.
- Disable automatic redirects or manually process each redirect with the same full validation.
- Enforce redirect count, timeout, response-size and concurrency limits.
- Defend against alternate IP encodings and IPv6 edge cases.
- Do not assume hostname validation alone or a preflight DNS lookup safely pins a later fetch connection.
- Experimentally verify whether the selected Cloudflare runtime can securely bind DNS resolution to the outbound connection destination. If not, design a separate controlled monitoring service with enforceable egress/network restrictions.
- Add adversarial tests for redirect-to-private-IP, DNS rebinding, mixed DNS answers, IPv6, metadata addresses and unusual URL forms.

This is a release blocker, not a later enhancement.

## 6. Current repository and infrastructure audit (2026-12-26)

### Repository findings

- The repo is a small Next.js 15 / React 19 / TypeScript application.
- `app/page.tsx` redirects to `/owlert.html`; the customer-facing interface is primarily static HTML/CSS/JavaScript in `public/`.
- The current dashboard explicitly labels its sample figures and sample incident data as sample data. These must never be presented as real customer monitoring metrics.
- The homepage chat is a scripted demonstration, not a live diagnostic or repair agent.
- `public/owlert-auth.js` connects directly to Supabase Auth and reads/writes OWLERT monitor rows using the public publishable key. Public keys are expected to be public, but all data access must remain protected by verified RLS and server-side authorization.
- `workers/monitor-engine.js` contains an early scheduled handler and a basic monitoring loop.
- The worker's current `safeUrl` check uses hostname string checks and does not bind resolved DNS to the actual connection.
- The worker uses `redirect: "follow"`, so the application does not explicitly inspect and revalidate each redirect before following it. Change to manual redirect handling and revalidate every hop.
- Cloudflare's deployed global `fetch()` has platform protections that block direct IP-literal requests and hostnames resolving to private, loopback, link-local, broadcast or internal Cloudflare ranges. These are useful defense-in-depth, but they do not replace OWLERT's URL policy, redirect-by-redirect validation, adversarial testing and verified egress design. See [Cloudflare outbound fetch IP protections](https://developers.cloudflare.com/workers/runtime-apis/fetch/#outbound-fetch-ip-protections).
- `lib/email.ts` contains a server-side Resend helper.
- No application API route, automated test suite, package lockfile, or Cloudflare Worker configuration file appeared in the audited repository tree. Reconfirm before adding any.

### Supabase findings

- Existing project: `Paxora-Command-Center`, project ref `mcbwffafkeamvunqwzfh`, currently healthy.
- OWLERT tables exist: `owlert_monitors`, `owlert_checks`, `owlert_incidents`, `owlert_notification_preferences`.
- RLS is enabled on these tables.
- Existing policies scope monitor and notification-preference writes to the signed-in owner; check and incident reads are scoped through the owning monitor.
- These tables are in a shared PAXORA project. Do not treat that as the final OWLERT production architecture.

### Cloudflare findings

- Account contains Workers named `owlert` and `owlert-monitor-engine`.
- `owlert-monitor-engine` currently has no Cron schedules, no listed secrets and no configured resource bindings.
- Its deployed metadata reports it was last deployed from a dashboard template, so it is not yet demonstrably released from the audited GitHub source.
- Therefore its scheduled handler is not scheduled to run, and the Worker lacks the required Supabase service-role secret/binding.
- The source code and deployed configuration must be reconciled before declaring monitoring operational.
- The `owlert` application Worker is a separate deployed resource; do not assume it is the monitor engine.

### Security advisory context

The shared Supabase project currently reports security advisor warnings for a PAXORA wallet SECURITY DEFINER function exposed to anonymous/authenticated execution and disabled leaked-password protection. These are shared-project findings, not OWLERT-specific code findings. Do not modify unrelated PAXORA functions as part of OWLERT work.

### CI baseline added during the initial audit

- Added `.github/workflows/ci.yml` to run lint, TypeScript checking and a production build on pushes and pull requests to `main`.
- The first run reached the lint step and failed because `eslint.config.mjs` imported Next.js ESLint flat-config modules without their `.js` extensions.
- Corrected both imports in commit `e8e4ec3`. A post-fix run has not yet been observed, so lint/typecheck/build are not yet marked passing.

## 7. Delivery sequence and quality gates

### Stage 0 — Foundation audit
- Confirm source, deployment targets, environments, secrets and current database ownership.
- Establish baseline build/lint/typecheck and automated tests.
- Document current behavior and known gaps.
- No broad rewrites.

### Stage 1 — Secure foundation
- Decide and provision dedicated OWLERT production data boundary.
- Implement server-side configuration and secret management.
- Establish tenant-aware schema, RLS, authorization, audit events and rate limits.
- Define staging and production separation.

### Stage 2 — Safe monitoring engine
- Resolve SSRF architecture experimentally before enabling arbitrary customer URLs.
- Implement scheduled execution with bounded concurrency, retries and idempotency.
- Persist checks, incidents and recovery events.
- Configure and verify real Cron triggers and secrets.
- Test redirects, DNS rebinding, private-address blocking, timeout and failure cases.

### Stage 3 — Real Core product
- Replace sample dashboard values with database-backed metrics.
- Complete project/monitor management, history, incident lifecycle and notifications.
- Test signup, login, session renewal, logout and owner isolation.
- Verify real email delivery and alert deduplication.

### Stage 4 — VibeCheck and Quality Intelligence
- Connect authorized GitHub repositories using least-privilege OAuth/App installation.
- Inspect code, dependencies, configuration and architecture.
- Add unit, integration, API, end-to-end and user-journey testing.
- Add browser checks for UI behavior, dead controls and responsiveness.
- Produce evidence-backed findings and prioritized repair plans.

### Stage 5 — Controlled remediation
- Build isolated repair branches/workspaces and diff review.
- Add policy-based low-risk actions and explicit approval for high-risk changes.
- Run tests and security checks before release.
- Add rollback, emergency stop, audit logs and production verification.

### Stage 6 — Expansion and launch
- Add deeper observability, synthetic journeys, Protect, Teams and Status in stages.
- Conduct security, load, abuse and recovery testing.
- Verify deployment, alerts, backups and rollback in production.

## 8. Permanent engineering rules

- Inspect before changing.
- Preserve working behavior and make incremental changes.
- Fix root causes, not symptoms.
- Never claim a feature is complete without tests and evidence.
- Never fabricate metrics, incidents, diagnostics or repair success.
- Keep development, staging and production distinct.
- Use persistent database-backed state.
- Secure authentication, tenant isolation, secrets and outbound network access.
- Apply rate limiting and abuse protection.
- Test real runtime behavior, not only a successful build.
- Document decisions, risks, known limitations and rollback paths.
- Control infrastructure and AI costs; do not add paid services without a demonstrated need and cost review.

## Immediate next actions

1. Establish a reproducible baseline for the current repository (install, lint, typecheck, build).
2. Reconcile the deployed `owlert-monitor-engine` with source and confirm why it has no schedules, secrets or bindings.
3. Resolve the DNS/connection destination binding experiment and choose a safe egress architecture.
4. Plan the dedicated OWLERT Supabase project and migration without touching PAXORA production data.
5. Only then enable real customer monitoring.

# Go frontend handoff

## What this repository is

This is a separate English-language Next.js frontend for the incremental Go
API in [Thorium234/goChama](https://github.com/Thorium234/goChama). It does not
replace or modify the original Python backend or frontend. The app uses
Next.js 16, React 19, Tailwind CSS 4, and Axios.

Read [AGENTS.md](AGENTS.md) before changing the app. It requires consulting the
installed Next.js documentation under `node_modules/next/dist/docs/` for the
relevant API because this Next.js version has breaking changes.

## Local setup

Use Node.js 20.9 or newer. Install dependencies and create `.env.local`:

```dotenv
CHAMACORE_API_ORIGIN=http://localhost:8000
CHAMACORE_API_V1_PREFIX=/api/v1
```

Then run:

```powershell
npm ci
npm run dev
```

The browser calls the same-origin `/api/v1` path. `next.config.ts` proxies it
server-side to `CHAMACORE_API_ORIGIN` and the configured API prefix, so browser
CORS configuration is not needed. Keep the Go API origin server-only; never
place credentials in a `NEXT_PUBLIC_*` variable.

For production, set `NEXT_PUBLIC_SITE_URL` to the real public HTTPS origin
before building. Without it, canonical URLs, social-card metadata, and the
sitemap directive are omitted instead of emitting a false localhost URL. No
deployment domain was supplied for this project.

## Verification and release

```powershell
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

The Go API must be running against its migrated PostgreSQL schema. See the Go
API repository's [README](https://github.com/Thorium234/goChama/blob/main/README.md)
and [HANDOFF](https://github.com/Thorium234/goChama/blob/main/HANDOFF.md).
The frontend does not migrate or connect directly to PostgreSQL.

## Feature boundaries

The app presents the Go API's implemented account access, Chama and membership
management, contributions, registration fees, shares, loans, payouts, ledger
and audit records, platform administration, and Daraja payment-connection
management.

The Go API does not yet support payment initiation and callback settlement,
notifications, or PDF statements. The frontend intentionally does not present
those as working features. Keep these boundaries until the corresponding Go
routes, tests, and UI flows are implemented together.

## Takeover priorities

1. Verify sign-in, session revocation, role gating, and cross-member data
   isolation against a reachable PostgreSQL integration environment; the
   current UI build does not prove backend ownership enforcement.
2. Add end-to-end coverage for the user journeys in the route groups under
   `app/(app)` and maintain parity with the Go API's response contracts.
3. Implement currently unavailable payment, notification, and statement
   workflows only after their Go endpoints and integration tests exist.
4. Set the real public site origin before production builds and verify
   canonical, Open Graph, robots, and sitemap output for that deployment.

The Go API's one-million-account target has not been load-tested, so do not
make frontend performance or service-capacity claims based on the account
count alone. The contact details currently shown on the landing page are
`inyangalapaul5@gmail.com` and `0794012427`; no logo or public domain was
provided.

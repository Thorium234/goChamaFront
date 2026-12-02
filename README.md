# ChamaCore Go Frontend

An English-language Next.js frontend for the incremental Go API in
[`Thorium234/goChama`](https://github.com/Thorium234/goChama). The existing
Python backend and frontend remain separate and unchanged by this copy.

The UI currently covers account access, Chama and membership management,
contributions, registration fees, shares, loans, payouts, ledger and audit
records, platform administration, and Daraja payment-connection management.
Payment initiation and callback settlement, notifications, and PDF statements
are not implemented in the Go API and are not presented as available features.

## Run locally

Requirements: Node.js 20+ and a running Go API.

Create `.env.local`:

```dotenv
CHAMACORE_API_ORIGIN=http://localhost:8000
CHAMACORE_API_V1_PREFIX=/api/v1
```

The browser calls `/api/v1` on the Next.js origin. Next.js forwards those
requests server-side to the Go API, so browser CORS configuration is not
required. The API origin is server-only; do not put credentials in this file.

Set `NEXT_PUBLIC_SITE_URL` to the real, public HTTPS origin before the
production build to enable canonical URLs, social preview images, sitemap URLs,
and the robots sitemap directive. It is intentionally unset until a deployment
domain is supplied.

See [HANDOFF.md](HANDOFF.md) for the architecture, feature boundaries, and
prioritized work for the next maintainer.

```powershell
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Verify and deploy

```powershell
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

Deploy the Next.js application and Go API behind HTTPS. Set the API origin and
prefix before building the Next.js app, and set the Go API's
`CHAMACORE_API_V1_PREFIX` to the same prefix. The Go service must use a migrated
PostgreSQL database; see the Go API
[README](https://github.com/Thorium234/goChama/blob/main/README.md).

The landing page does not claim a public domain, customer proof, performance
capacity, or payment flows that the Go API does not provide. Contact details
shown on the site are `inyangalapaul5@gmail.com` and `0794012427`. No logo asset
is included.

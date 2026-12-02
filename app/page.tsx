import type { Metadata } from "next";
import Link from "next/link";

import { getSiteURL } from "@/lib/site-url";

const siteURL = getSiteURL();
const productDescription =
  "ChamaCore helps savings groups manage membership, contributions, shares, loans, payouts and an auditable financial ledger.";

const productSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ChamaCore",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: productDescription,
  featureList: [
    "Chama membership and role management",
    "Contribution, registration-fee and share records",
    "Loan, repayment and payout workflows",
    "Append-only double-entry ledger and audit history",
    "Payment-provider connection management",
  ],
  url: siteURL?.toString(),
};

export const metadata: Metadata = {
  alternates: siteURL ? { canonical: siteURL } : undefined,
  openGraph: {
    type: "website",
    locale: "en",
    siteName: "ChamaCore",
    title: "ChamaCore | Chama management software",
    description:
      "Membership, contributions, shares, loans and payouts—connected through role-aware workflows and an auditable financial ledger.",
    url: siteURL?.toString(),
    images: siteURL
      ? [
          {
            url: new URL("/og-image", siteURL).toString(),
            width: 1200,
            height: 630,
            alt: "ChamaCore — Chama finance in clear view",
          },
        ]
      : undefined,
  },
  twitter: siteURL
    ? {
        card: "summary_large_image",
        title: "ChamaCore | Chama management software",
        description: productDescription,
        images: [new URL("/og-image", siteURL).toString()],
      }
    : undefined,
};

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2 7h9M7 3l4 4-4 4" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(/</g, "\\u003c"),
        }}
      />
      <main className="marketing">
        <header className="marketing-header">
          <Link className="wordmark" href="/" aria-label="ChamaCore home">
            CHAMACORE
          </Link>
          <nav className="marketing-nav" aria-label="Product">
            <a href="#ledger">Ledger</a>
            <a href="#workflows">Workflows</a>
            <a href="#payments">Payments</a>
          </nav>
          <div className="marketing-actions">
            <Link className="text-link" href="/login">
              Sign in
            </Link>
            <Link className="portal-button" href="/register">
              Create account
            </Link>
          </div>
        </header>

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="micro-label">Chama finance / in clear view</p>
            <h1 id="hero-title">
              Your Chama,
              <br />
              <span>in full view.</span>
            </h1>
            <p className="hero-description">
              Membership, contributions, shares, loans and payouts—connected
              through role-aware workflows and an append-only financial ledger.
            </p>
            <div className="hero-actions">
              <Link className="portal-button" href="/register">
                Create an account <ArrowIcon />
              </Link>
              <a className="portal-button portal-button-secondary" href="#workflows">
                Explore the system
              </a>
            </div>
            <p className="hero-note">
              <span className="signal-dot" />
              Built for the people who keep a group accountable.
            </p>
          </div>

          <div className="hero-stage" role="img" aria-label="ChamaCore record flow illustration">
            <div className="stage-head">
              <span className="stage-label">Record flow / ChamaCore</span>
              <span className="stage-label">API workflow</span>
            </div>
            <div className="stage-flow">
              <div className="flow-node">
                <span className="flow-node-icon">01</span>
                <span className="flow-node-copy">
                  <strong>People &amp; roles</strong>
                  <span>Member identity</span>
                </span>
              </div>
              <span className="flow-line" aria-hidden="true" />
              <div className="flow-node">
                <span className="flow-node-icon">02</span>
                <span className="flow-node-copy">
                  <strong>Group workflows</strong>
                  <span>Fees · shares · loans</span>
                </span>
              </div>
              <span className="flow-line" aria-hidden="true" />
              <div className="flow-node">
                <span className="flow-node-icon">03</span>
                <span className="flow-node-copy">
                  <strong>Financial record</strong>
                  <span>Ledger · audit history</span>
                </span>
              </div>
            </div>
            <div className="stage-foot">
              <span>One source of record</span>
              <span>Access checked at the API</span>
            </div>
          </div>
        </section>

        <div className="signal-strip" aria-label="Supported capabilities">
          <span>One place for group finance</span>
          <span><strong>Membership</strong></span>
          <span><strong>Contributions</strong></span>
          <span><strong>Shares</strong></span>
          <span><strong>Loans</strong></span>
          <span><strong>Payouts</strong></span>
        </div>

        <section id="ledger" className="content-section" aria-labelledby="ledger-title">
          <div>
            <p className="section-label">The financial record</p>
            <h2 id="ledger-title">Every movement has a place.</h2>
          </div>
          <div className="content-copy">
            <p>
              Keep contribution, registration-fee, share, loan and payout
              workflows tied to the group ledger. ChamaCore records financial
              events as balanced entries; authorized members can review the
              history without editing the ledger itself.
            </p>
            <div className="ledger-flow" aria-label="A financial event moves through four records">
              <div><span>01 / Initiate</span><strong>Member activity</strong></div>
              <div><span>02 / Review</span><strong>Role-based approval</strong></div>
              <div><span>03 / Post</span><strong>Balanced ledger entry</strong></div>
              <div><span>04 / Inspect</span><strong>Audit history</strong></div>
            </div>
          </div>
        </section>

        <section id="workflows" className="content-section" aria-labelledby="workflows-title">
          <div>
            <p className="section-label">Access follows responsibility</p>
            <h2 id="workflows-title">Clear roles. Shared accountability.</h2>
          </div>
          <div className="content-copy">
            <p>
              Each request is checked against the signed-in account, active
              membership and required Chama role. Members see their group’s
              records; leadership actions stay with the people authorized to
              manage them.
            </p>
            <div className="role-list">
              <article>
                <h3>Member</h3>
                <p>Access group records and follow contributions, shares, loans and payouts.</p>
              </article>
              <article>
                <h3>Chairperson</h3>
                <p>Manage the group roster, payment connections and leadership workflows.</p>
              </article>
              <article>
                <h3>Treasurer</h3>
                <p>Work with financial records and the ledger within assigned permissions.</p>
              </article>
              <article>
                <h3>Secretary</h3>
                <p>Support member administration and review the group’s audit history.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="payments" className="content-section" aria-labelledby="payments-title">
          <div>
            <p className="section-label">Provider connections</p>
            <h2 id="payments-title">A careful path for payments.</h2>
          </div>
          <div className="content-copy">
            <p>
              Authorized leaders can configure and validate supported payment
              provider connections. Credentials are encrypted by the backend
              and are never returned to the browser.
            </p>
            <p className="payment-note">
              Payment initiation and provider callback settlement are not yet
              available in this Go API. Connections can be managed, but members
              cannot start or confirm payments through this application yet.
            </p>
          </div>
        </section>

        <section className="closing" aria-labelledby="closing-title">
          <div>
            <p className="section-label">Start with a clear record</p>
            <h2 id="closing-title">Bring your group into view.</h2>
            <p>
              Create an account, then set up a Chama and invite the people who
              keep its records moving.
            </p>
          </div>
          <Link className="portal-button" href="/register">
            Create an account <ArrowIcon />
          </Link>
        </section>

        <footer className="marketing-footer">
          <span>© {new Date().getFullYear()} ChamaCore</span>
          <a href="mailto:inyangalapaul5@gmail.com">inyangalapaul5@gmail.com</a>
          <a href="tel:0794012427">0794012427</a>
        </footer>
      </main>
    </>
  );
}

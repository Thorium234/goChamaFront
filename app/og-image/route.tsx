import { ImageResponse } from "next/og";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          background:
            "radial-gradient(ellipse at 72% 32%, rgba(106,108,246,.34), transparent 38%), linear-gradient(135deg,#13162b,#0b0d1a 72%)",
          color: "#bfd2ff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 17,
            letterSpacing: 7,
          }}
        >
          <span>CHAMACORE</span>
          <span style={{ color: "#ff6a3d" }}>CHAMA FINANCE / IN CLEAR VIEW</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              color: "#f0f3ff",
              fontSize: 80,
              fontWeight: 600,
              letterSpacing: -6,
              lineHeight: 1,
            }}
          >
            <span>Your Chama,</span>
            <span>in full view.</span>
          </div>
          <div style={{ maxWidth: 850, fontSize: 26, lineHeight: 1.45, opacity: 0.82 }}>
            Membership, contributions, shares, loans and payouts—connected through role-aware
            workflows and an auditable financial ledger.
          </div>
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 16, letterSpacing: 2 }}>
          <span>MEMBERSHIP</span>
          <span>CONTRIBUTIONS</span>
          <span>SHARES</span>
          <span>LOANS</span>
          <span>PAYOUTS</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

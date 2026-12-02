import type { NextConfig } from "next";

const backendURL = new URL(process.env.CHAMACORE_API_ORIGIN ?? "http://localhost:8000");
if (
  (backendURL.protocol !== "http:" && backendURL.protocol !== "https:") ||
  backendURL.username ||
  backendURL.password ||
  backendURL.pathname !== "/" ||
  backendURL.search ||
  backendURL.hash
) {
  throw new Error("CHAMACORE_API_ORIGIN must be an HTTP(S) origin without credentials or a path.");
}

const configuredPrefix = (process.env.CHAMACORE_API_V1_PREFIX ?? "/api/v1").trim();
const normalizedPrefix = configuredPrefix.replace(/^\/+|\/+$/g, "");
if (
  !configuredPrefix ||
  !normalizedPrefix ||
  configuredPrefix.includes("..") ||
  configuredPrefix.includes("//") ||
  /[?#]/.test(configuredPrefix)
) {
  throw new Error("CHAMACORE_API_V1_PREFIX must be a non-empty URL path.");
}
const backendAPIPrefix = `/${normalizedPrefix}`;

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${backendURL.origin}${backendAPIPrefix}/:path*`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), geolocation=(), microphone=()",
          },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;

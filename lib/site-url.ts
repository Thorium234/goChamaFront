export function getSiteURL(): URL | null {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return null;

  const url = new URL(value);
  if (
    (url.protocol !== "https:" && process.env.NODE_ENV === "production") ||
    (url.protocol !== "https:" && url.protocol !== "http:") ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL must be an absolute HTTP(S) origin without credentials, path, query, or fragment."
    );
  }
  return url;
}

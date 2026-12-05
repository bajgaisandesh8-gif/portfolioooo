// Canonical public origin for metadata, sitemap and crawler directives.
// Set NEXT_PUBLIC_SITE_URL in Vercel when a custom domain is connected.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://portfolioooo-mauve.vercel.app").replace(/\/$/, "");

// True on local dev and Vercel previews: lists what still needs confirming (see lib/data.ts).
export const showPending = process.env.SHOW_PENDING === "1";

export const credit = { label: "KRUMO", url: "https://krumo.com.np" };

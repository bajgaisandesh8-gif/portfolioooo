// Canonical public origin for metadata, sitemap and crawler directives.
export const siteUrl = "https://portfolioooo-mauve.vercel.app";

// sessionStorage key for the welcome intro. Read by components/Loader.tsx and by the inline
// script in app/layout.tsx, which hides the intro before hydration on repeat visits.
export const INTRO_SEEN_KEY = "sb-intro-seen";

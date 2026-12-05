# Sandesh Bajgai — Personal Portfolio

A personal portfolio built with **Next.js 14, TypeScript, Tailwind CSS and Framer Motion**.

## Links

| | URL |
|---|---|
| **Live site** (`main`) | https://portfolioooo-mauve.vercel.app |
| **Preview** (`feature/redesign`) | https://portfolioooo-git-feature-redesign-sandesh17.vercel.app |

Every branch pushed to GitHub gets its own Vercel preview at `https://portfolioooo-git-<branch-name>-sandesh17.vercel.app`, and the Vercel bot posts the link on each pull request. Merging into `main` updates the live site.

Previews are behind Vercel Deployment Protection, so they ask for a Vercel login. To share a preview with someone outside the Vercel account, turn protection off for previews (Vercel → Project → Settings → Deployment Protection) or create a shareable link from the deployment page.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run typecheck
npm run build
npm start
```

The `lint` script remains as a compatibility alias for the TypeScript check. It is not an ESLint run.

## Update portfolio content

All content lives in `lib/data.ts`: profile, projects, the Soaltee internship, achievements, journey, skills and the capability map.

- **Unconfirmed information** goes in a project's or section's `pending` list, or stays `undefined` (for example the internship role, department and dates). Never fill these in from guesses.
- **Pending notes are preview-only.** On local dev and Vercel preview deployments, each section shows a dashed amber "Preview only · To confirm" box listing what is still missing. On the live site (`main`, `VERCEL_ENV=production`) these boxes and any empty "To be confirmed" fields are never rendered. Remove an item from `pending` once it is confirmed and added.
- **Photos:** 16:9 JPGs in `public/images/<project>/` (currently `radix-ai/` and `skill-hunt/`), resized for the web with photo metadata removed. Add internship photos under `public/images/soaltee/`.
- **Field photos** (`components/NetworkGallery.tsx`) still load from the old GitHub Pages site. Once confirmed, move them into `public/images/infrastructure/` and change `base`.
- **Lab notes** are in `components/FieldNotes.tsx`; each note accepts an optional `date` and `link`.
- Set `NEXT_PUBLIC_SITE_URL` in Vercel when a custom domain is connected; metadata, sitemap and structured data use it.
- The social share card (`app/opengraph-image.tsx`) and favicon (`app/icon.svg`) are generated from code.

## Automated features

- **GitHub activity feed:** reads only public events from the profile's own public repositories. GitHub's events feed no longer carries commit messages or pull request titles, so the server looks those up separately (cached for a day) and falls back to the branch name or PR number if the lookup fails. The feed refreshes every 30 minutes and shows a friendly message if GitHub rate-limits. No token is required; optionally set `GITHUB_TOKEN` (fine-grained, no extra permissions) in Vercel to raise the API rate limit. It is server-side only and never sent to the browser.
- **Contact form:** validates submissions and stores them in the Supabase `contact_messages` table when `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` are configured. Otherwise the form falls back to the visitor's email app. Two spam traps: a hidden honeypot field, and submissions made less than 2.5 seconds after the page loaded are silently ignored.
- **Continuous integration:** GitHub Actions runs dependency installation, TypeScript checking and a production build for pull requests to `main`, and pushes to `main`, `upgrade/**` and `feature/**`.

## Contact form setup

Configure `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in the deployment environment. Create the `contact_messages` table and apply a restrictive Row Level Security policy that permits public inserts only for the expected fields and no public reads. Never expose a Supabase service-role key in the browser or commit secrets to Git. Test it end to end on a preview before relying on it.

## Design system

- **Colour:** neutral near-black background (`#08090B`), one teal accent (`#2DD4BF`) for interaction and status, amber (`#F5C451`) only for awards. Tokens are in `tailwind.config.ts` and `app/globals.css`; text colours meet WCAG AA contrast.
- **Type:** Space Grotesk (headings), Inter (body), JetBrains Mono (labels and meta), self-hosted through `next/font`.
- **Motion:** short fade-ups (CSS, so first-paint content never waits for JavaScript), 150–200ms hover transitions, a typing caret in the hero and a flowing line on the selected capability-map node. Everything is disabled under "reduce motion". No custom cursor, 3D scene or loading screen.

Site by [KRUMO](https://krumo.com.np).

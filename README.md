# Sandesh Bajgai — Personal Portfolio

A personal portfolio built with **Next.js 14, TypeScript, Tailwind CSS, React Three Fiber, Three.js and Framer Motion**.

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

## Automated features

- **GitHub activity feed:** reads only public events from the profile's own public repositories. GitHub's events feed no longer carries commit messages or pull request titles, so the server looks those up separately (cached for a day) and falls back to the branch name or PR number if the lookup fails. The feed itself refreshes every 30 minutes. No token is required; optionally set `GITHUB_TOKEN` (fine-grained, no extra permissions) in Vercel to raise the API rate limit.
- **Contact form:** validates submissions and stores them in the Supabase `contact_messages` table when `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` are configured. Otherwise, the UI falls back to the visitor's email app.
- **Continuous integration:** GitHub Actions runs dependency installation, TypeScript checking and a production build for pull requests to `main`, and pushes to `main`, `upgrade/**` and `feature/**`.

## Update portfolio content

- Edit `lib/data.ts` for profile details, links, skills, curated projects, achievements, journey and capability-map nodes.
- Replace `public/sandesh.jpg` with your own portrait. The image is used as the hero fallback and 3D texture.
- Set `NEXT_PUBLIC_SITE_URL` to the final canonical website URL when the domain is ready.
- The GitHub activity feed is implemented in `components/GitHubPulse.tsx`.
- The social share card (`app/opengraph-image.tsx`) and favicon (`app/icon.svg`) are generated from code; update them if the name or focus changes.
- The welcome intro plays once per browser session (`components/Loader.tsx`); visitors can skip it with a click, key press or scroll.

## Contact form setup

Configure `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in the deployment environment. Create the `contact_messages` table and apply a restrictive Row Level Security policy that permits public inserts only for the expected fields. Never expose a Supabase service-role key in the browser or commit secrets to Git.

## Design direction

The portfolio combines an editorial dark interface, violet/cyan accents, a 3D portrait and an interactive capability map. The map describes learning and project areas; it is not a proficiency score or a live network monitor.

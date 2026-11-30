# Sandesh Bajgai — Personal Portfolio

A personal portfolio built with **Next.js 14, TypeScript, Tailwind CSS, React Three Fiber, Three.js and Framer Motion**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production checks

```bash
npm run lint
npm run build
npm start
```

## Update portfolio content

- Edit `lib/data.ts` for profile details, links, skills, projects, achievements, journey and capability-map nodes.
- Replace `public/sandesh.jpg` with your own portrait. The image is used as the hero fallback and 3D texture.
- Set `NEXT_PUBLIC_SITE_URL` to the final canonical website URL when the domain is ready.

## Contact form

The contact endpoint uses `CONTACT_WEBHOOK_URL` when configured. Without it, the form falls back to the visitor's email app using the address in `lib/data.ts`. Do not commit webhook URLs, API keys or other secrets.

## Design direction

The portfolio combines an editorial dark interface, a restrained mint/blue accent system, a 3D portrait and an interactive capability map. The map describes learning and project areas; it is not a proficiency score or a live network monitor.

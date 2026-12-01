# Portfolio Upgrade Plan

## Direction

- Visual style: dark, cinematic and restrained.
- Identity: balanced cybersecurity and software engineering, supported by networking fundamentals.
- Portrait: use the existing real portrait from the original `sandesh` repository. Do not substitute stock or generated people.

## Existing implementation audit

- Framework: Next.js 14, React 18 and TypeScript.
- Styling and motion: Tailwind CSS, Framer Motion and custom CSS.
- 3D: React Three Fiber / Three.js.
- The original `ASSETS/IMAGES/myphoto.jpg` portrait is copied into `public/sandesh.jpg` so the live portfolio no longer depends on the old GitHub Pages host.
- The hero and 3D portrait scene both use the local `/sandesh.jpg` asset.
- The site already has sections for projects, skills, field notes, achievements, journey and contact.
- Content is centralized in `lib/data.ts`.

## Work started

- [x] Create an isolated feature branch instead of changing production directly.
- [x] Make the rotating hero roles communicate both cybersecurity and software development.
- [x] Update the hero summary and focus label so software is not hidden behind cybersecurity.
- [x] Confirm the existing hero and 3D scene use the original portrait from the older repository.

## Remaining implementation phases

### 1. Visual system
- [x] Refine the dark palette to midnight violet, lavender and cyan across custom CSS and Tailwind classes.
- [ ] Keep contrast, focus states and reduced-motion support accessible.
- [ ] Preserve the existing responsive layout and avoid adding decorative effects that slow the page.

### 2. Portrait and hero
- [x] Keep the original portrait as the single main profile image and copy it into `public/sandesh.jpg`.
- [ ] Check the image crop and focal point on desktop and mobile.
- [ ] Keep the 3D treatment optional and retain a clear static portrait fallback.

### 3. Project evidence
- [ ] Give each featured project a clear status: live, educational demo, in development or planning.
- [ ] Add only genuine screenshots and verified repository/demo links.
- [ ] Do not invent metrics, credentials, experience or completion claims.

### 4. Content and credibility
- [ ] Keep cybersecurity and software engineering equally visible.
- [ ] Separate completed work from learning notes and planned work.
- [ ] Review education, achievements, contact details and external links for accuracy.

### 5. Quality and release
- [ ] Run TypeScript checks and a production build.
- [ ] Test navigation, project links, contact fallback and mobile layout.
- [ ] Check image loading, keyboard access, reduced motion and metadata.
- [ ] Review the Vercel preview before merging to the production branch.

## Acceptance criteria

The upgrade is ready when the original portrait loads reliably, the two career directions are clear, project claims are evidence-based, the site works on mobile and desktop, and the production build passes.

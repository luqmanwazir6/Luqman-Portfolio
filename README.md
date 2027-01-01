# Luqman Khan · Portfolio

Personal portfolio for [Luqman Khan](https://luqman-khan.vercel.app/), built with React 18 and Vite. The portfolio, CV and credential viewer work without a WebGL context.

## Local development

Use Node 22.13+ and npm. Run `npm ci`, then `npm run dev`. Run `npm run build` to create the production bundle in `dist/` and `npm run preview` to serve it locally.

- `npm run lint` checks JavaScript and JSX. Run `npm run typecheck` for the TypeScript sculpture data.
- `npm test` checks project and credential assets, technology relationships, CV consistency and demo totals.
- `npm run test:e2e` runs Playwright against the development server. Install Chromium with `npx playwright install chromium` or set `BROWSER_CHANNEL=msedge` for a local Edge install. Set `TEST_URL` to target a separate local preview. The development-only form test injects a simulated key and intercepts the endpoint.
- Press Ctrl or Command + K to search. Use Behind the Build to inspect actual layout and typography. Escape closes the active dialog.

## Content and implementation

- `src/data/` contains projects, case study notes, the technology map, education, experience and issuer links. Use a repository URL only when its code matches the project. The Service Finder frontend repository has a misleading name, but its HTML and package information identify the service directory.
- `src/components/three/` contains the LK sculpture, monitor and engineering map. They load near the viewport and render on demand. Narrow screens, reduced motion, data saver and unsupported WebGL use the static versions.
- `src/motion.js` registers GSAP plugins. `src/navigation.js` drives the Lenis clock and measures the sticky header. The mobile layout uses native scrolling.
- `public/images/` contains web-ready images. Keep the previews in `thumbs/` consistent with the project and certificate filenames. Original portrait collections stay outside the repository.
- The site serves Archivo, Instrument Serif and IBM Plex Mono locally. The bilingual donation demo loads Noto Nastaliq Urdu on demand.
- `public/cv.pdf` and `src/data/cvPdfData.js` must contain the same PDF. The preview uses the embedded copy to support browsers that intercept PDF URLs.
- `src/config/config.js` configures contact details. Without a public `VITE_WEB3FORMS_KEY`, the form opens an email draft. WhatsApp opens a prefilled conversation. Visitors confirm sending in their chosen app.
- `vercel.json` retains deployment cache and security headers. The existing GitHub production branch is `main`.

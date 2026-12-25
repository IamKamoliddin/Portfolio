# Kamoliddin Rajabov: personal portfolio

A single-page portfolio built with React, Vite, Tailwind CSS, Framer Motion, Three.js and Lucide React.

## Run it locally

You need Node.js 22.12 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open the address it prints (usually http://localhost:5173).

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with live reload |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run check:content` | Lists details you haven't filled in, and missing files |

## Add your information

All content is in `src/data/`. A value of `null` means "not provided": the site hides it or labels it "coming soon", so there are no broken links.

| To change | Edit |
| --- | --- |
| Name, bio, links, CV, availability, education, SEO | `src/data/personalInfo.js` |
| Projects | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Certificates | the `certificates` folder |
| Timeline | `src/data/journey.js` |

- **Photo:** save it as `public/images/portrait.jpg`, then set `portrait.src` to `'/images/portrait.jpg'`. Portrait shape, about 900 x 1200 px, under 300 KB. It appears inside the 3D arch in place of the KR letters.
- **CV:** save it as `public/cv.pdf`, then set `cvUrl` to `'/cv.pdf'`. Until then, the Download CV button is hidden.
- **Project images:** save them in `public/images/projects/`, then set `image` or `screenshots` for that project.
- **Certificates:** drop photos or PDFs into the `certificates` folder, named `2027-05 - Name - Who gave it.jpg`. Any number works: the newest six show first, with a button for the rest. Links that prove them go in `src/data/certificates.js`.
- **Sky in the 3D scene:** follows the real sunrise and sunset at `location.latitude` and `location.longitude` in `personalInfo.js`. Each sky's look is in `SKIES` in `src/three/heroScene.js`.
- **Colors:** change the variables at the top of `src/index.css`.
- **3D hero:** `src/three/heroScene.js`. Colors for each theme are in `readTheme`.
- **Share image:** `public/images/og-image.png` is a fixed 1200 x 630 picture. Replace it if your name or title changes.

## Add a contact form (optional)

The contact section shows your links only. Set an endpoint and a validated contact form appears next to them.

1. Create a form with a service that accepts JSON posts, such as [Formspree](https://formspree.io), and copy its endpoint URL.
2. Copy `.env.example` to `.env.local` and set `VITE_CONTACT_ENDPOINT` to that URL.
3. Restart `npm run dev` and send yourself a test message.
4. In `vercel.json`, add the service's address after `connect-src 'self'`, for example `connect-src 'self' https://formspree.io`. Without it, the security rules block the form.
5. On Vercel, add the same variable under **Settings > Environment Variables**, then redeploy.

The endpoint is visible in the browser, so never put a secret key in it.

## Security

The site is static: no login, database or server code. `vercel.json` sends security headers that allow only the site's own files to load and run, and stop other sites from framing it. `npm run preview` uses the same headers.

- Loading anything from another site (analytics, an embedded video, a font) needs its address added to the `Content-Security-Policy` line in `vercel.json`.
- Never put passwords or secret keys in this project. Everything in `src/` and `public/` can be read by visitors.
- Install with `npm ci`, and run `npm audit` before publishing.

## Upload to GitHub

Git is already set up with a first commit. Create an empty repository on GitHub (no README or license), then run these in this folder, using your own repository URL:

```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

```bash
git push -u origin main
```

## Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Choose **Add New > Project** and import the repository.
3. Keep the detected settings (Vite, `npm run build`, `dist`) and select **Deploy**.

Every push to `main` then deploys automatically. The social sharing tags pick up your Vercel address during the build.

## Connect a custom domain

1. In the Vercel project, open **Settings > Domains** and add your domain.
2. At your domain registrar, create the DNS records Vercel shows you.
3. Wait for Vercel to verify them. HTTPS is set up for you.
4. Set `siteUrl` in `src/data/personalInfo.js` to the new address and push.

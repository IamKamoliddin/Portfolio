import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { personalInfo } from './src/data/personalInfo.js';
import { certificatesFolder } from './scripts/certificates-plugin.js';
import vercel from './vercel.json' with { type: 'json' };

// `npm run preview` answers with the same security headers as Vercel, so a rule
// that would break the page shows up before it is published.
const securityHeaders = Object.fromEntries(vercel.headers[0].headers.map(({ key, value }) => [key, value]));

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Fills the <!--seo--> marker in index.html from personalInfo.js, so the page
 * title, description and social tags never drift from the site's content.
 */
function seoFromPersonalInfo() {
  const { name, role, seo, siteUrl, links, location, education } = personalInfo;
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const origin = (siteUrl || (vercelHost ? `https://${vercelHost}` : '')).replace(/\/$/, '');
  const title = `${name} | ${role}`;

  const metas = [
    ['name', 'description', seo.description],
    ['name', 'author', name],
    ['property', 'og:type', 'website'],
    ['property', 'og:site_name', name],
    ['property', 'og:title', title],
    ['property', 'og:description', seo.description],
    ['property', 'og:image', `${origin}/images/og-image.png`],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', `${name}, ${role}`],
    ['name', 'twitter:card', 'summary_large_image'],
    ...(origin ? [['property', 'og:url', `${origin}/`]] : []),
  ].map(([key, id, content]) => `<meta ${key}="${id}" content="${escapeHtml(content)}" />`);

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle: role,
    address: { '@type': 'PostalAddress', addressLocality: location.city, addressCountry: location.country },
    affiliation: { '@type': 'CollegeOrUniversity', name: education.university },
    ...(origin && { url: `${origin}/` }),
    ...((links.github || links.linkedin) && { sameAs: [links.github, links.linkedin].filter(Boolean) }),
  };

  return {
    name: 'seo-from-personal-info',
    transformIndexHtml: (html) =>
      html.replace('<!--seo-->', () =>
        [
          `<title>${escapeHtml(title)}</title>`,
          ...metas,
          ...(origin ? [`<link rel="canonical" href="${origin}/" />`] : []),
          `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
        ].join('\n    '),
      ),
  };
}

export default defineConfig({
  // three.js is one large file, but it loads separately after the page is up.
  build: { chunkSizeWarningLimit: 650 },
  preview: { headers: securityHeaders },
  plugins: [react(), tailwindcss(), seoFromPersonalInfo(), certificatesFolder()],
});

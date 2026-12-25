// Lists personal details that are still placeholders, and any file path in the
// data files that does not exist in public/.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { personalInfo as me } from '../src/data/personalInfo.js';
import { certificatesWithoutFile, verifyLinks } from '../src/data/certificates.js';
import { inspectCertificates } from './certificate-files.js';
import { projects } from '../src/data/projects.js';
import vercel from '../vercel.json' with { type: 'json' };

const inPublic = (path) => existsSync(fileURLToPath(new URL(`../public${path}`, import.meta.url)));
const missing = [];
const broken = [];
const want = (value, label) => value || missing.push(label);
const file = (path, label) =>
  path?.startsWith('/') && !inPublic(path) && broken.push(`${label}: public${path}`);

for (const [key, value] of Object.entries(me.links)) want(value, `personalInfo.links.${key}`);
want(me.cvUrl, 'personalInfo.cvUrl (optional; the button is hidden)');
want(me.portrait.src, 'personalInfo.portrait.src');
want(
  me.contactFormEndpoint || process.env.VITE_CONTACT_ENDPOINT,
  'contact form endpoint (optional; the form is hidden. VITE_CONTACT_ENDPOINT or personalInfo.contactFormEndpoint; .env files are not read here)',
);
file(me.cvUrl, 'CV');
file(me.portrait.src, 'Portrait');

for (const p of projects) {
  want(p.githubUrl, `${p.id}: githubUrl`);
  want(p.liveUrl, `${p.id}: liveUrl`);
  want(p.image, `${p.id}: image (using a drawn preview)`);
  want(p.screenshots.length, `${p.id}: screenshots`);
  want(p.details.lessons.length, `${p.id}: details.lessons`);
  file(p.image, p.id);
  p.screenshots.forEach((s) => file(s.src, p.id));
}

const found = inspectCertificates();
want(found.usable.length + certificatesWithoutFile.length, 'certificates (the section says "Coming soon")');
const tell = (names, message) => names.length && console.log(`${message}:\n  - ${names.join('\n  - ')}\n`);
tell(found.unsupported, 'Certificates the site cannot show. Save them as JPG, PNG, WebP or PDF');
tell(found.large, 'Large certificates that load slowly. Aim for under 1 MB');
const wrongLinks = Object.keys(verifyLinks).filter(
  (name) => !found.usable.some((usable) => usable.normalize('NFC') === name.normalize('NFC')),
);
tell(wrongLinks, 'Verify links whose file name matches nothing in the certificates folder');
if (found.withLocation.length) {
  tell(
    found.withLocation,
    'Photos that reveal where they were taken. Remove the location, or use a screenshot',
  );
  process.exitCode = 1;
}

// Links may only be web, email or file addresses. Anything else, such as
// "javascript:", could run code when a visitor clicks it.
const unsafe = [
  ...Object.entries(me.links).map(([key, url]) => [`personalInfo.links.${key}`, url, key === 'email']),
  ...Object.entries(verifyLinks).map(([name, url]) => [`Certificate "${name}"`, url]),
  ...certificatesWithoutFile.map((c) => [`Certificate "${c.title}"`, c.url]),
  ...projects.flatMap((p) => [
    [`${p.id}: githubUrl`, p.githubUrl],
    [`${p.id}: liveUrl`, p.liveUrl],
  ]),
].filter(
  ([, url, email]) => url && !(email ? /^[^\s@:/?&]+@[^\s@:/?&]+$/ : /^https:\/\/[^\s"'<>]+$/).test(url),
);

// The security rules must let the contact form reach its own service.
const endpoint = process.env.VITE_CONTACT_ENDPOINT || me.contactFormEndpoint;
const csp = vercel.headers[0].headers.find(({ key }) => key === 'Content-Security-Policy').value;
if (endpoint) {
  const origin = URL.canParse(endpoint) ? new URL(endpoint).origin : null;
  if (!endpoint.startsWith('https://')) unsafe.push(['Contact form endpoint', endpoint]);
  else if (
    !csp
      .match(/connect-src ([^;]*)/)[1]
      .split(' ')
      .includes(origin)
  ) {
    console.error(`The contact form is blocked. Add ${origin} after connect-src 'self' in vercel.json.\n`);
    process.exitCode = 1;
  }
}
if (unsafe.length) {
  console.error(
    `Links that must start with https://:\n  - ${unsafe.map(([label, url]) => `${label}: ${url}`).join('\n  - ')}\n`,
  );
  process.exitCode = 1;
}

if (missing.length)
  console.log(`Not provided yet (the site hides or labels these):\n  - ${missing.join('\n  - ')}\n`);
if (broken.length) {
  console.error(`Files that do not exist:\n  - ${broken.join('\n  - ')}`);
  process.exitCode = 1;
} else {
  console.log('No broken file paths.');
}

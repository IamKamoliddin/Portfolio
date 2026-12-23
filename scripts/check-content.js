// Lists personal details that are still placeholders, and any file path in the
// data files that does not exist in public/.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { personalInfo as me } from '../src/data/personalInfo.js';
import { projects } from '../src/data/projects.js';

const inPublic = (path) => existsSync(fileURLToPath(new URL(`../public${path}`, import.meta.url)));
const missing = [];
const broken = [];
const want = (value, label) => value || missing.push(label);
const file = (path, label) => path?.startsWith('/') && !inPublic(path) && broken.push(`${label}: public${path}`);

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

if (missing.length) console.log(`Not provided yet (the site hides or labels these):\n  - ${missing.join('\n  - ')}\n`);
if (broken.length) {
  console.error(`Files that do not exist:\n  - ${broken.join('\n  - ')}`);
  process.exitCode = 1;
} else {
  console.log('No broken file paths.');
}

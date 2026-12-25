import files from 'virtual:certificates';
import { certificatesWithoutFile, verifyLinks } from '../data/certificates.js';
import { readCertificateName } from './certificateName.js';

const links = Object.fromEntries(
  Object.entries(verifyLinks).map(([name, url]) => [name.normalize('NFC'), url]),
);

/** '2027-05' -> 'May 2027'. A year alone stays as it is. */
function readableDate(date = '') {
  const [year, month] = date.split('-');
  if (!month) return year;
  return new Date(Date.UTC(year, month - 1)).toLocaleDateString('en', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Every certificate, newest first; undated ones come last. */
export const certificates = [
  ...files.map(({ name: fileName, url: file }) => {
    const name = fileName.normalize('NFC');
    return {
      id: name,
      ...readCertificateName(name),
      file,
      isPdf: /\.pdf$/i.test(name),
      url: links[name],
    };
  }),
  ...certificatesWithoutFile.map((certificate, index) => ({ id: `drawn-${index}`, ...certificate })),
]
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  .map((certificate) => ({ ...certificate, date: readableDate(certificate.date) }));

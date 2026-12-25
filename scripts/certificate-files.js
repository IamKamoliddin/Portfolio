import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const folder = fileURLToPath(new URL('../certificates/', import.meta.url));

/** True if a photo says where it was taken (the GPS entry of its EXIF data). */
function hasLocation(data) {
  for (const marker of ['Exif\0\0', 'EXIF', 'eXIf']) {
    const found = data.indexOf(marker, 0, 'latin1');
    if (found < 0) continue;
    // The EXIF block starts with its byte order: II (little) or MM (big).
    const near = data.subarray(found, found + 32);
    const start = [near.indexOf('II*\0', 0, 'latin1'), near.indexOf('MM\0*', 0, 'latin1')].find(
      (i) => i >= 0,
    );
    if (start === undefined) continue;
    const exif = data.subarray(found + start);
    const little = exif[0] === 0x49;
    const u16 = (at) => (little ? exif.readUInt16LE(at) : exif.readUInt16BE(at));
    const u32 = (at) => (little ? exif.readUInt32LE(at) : exif.readUInt32BE(at));
    try {
      const first = u32(4);
      for (let i = 0; i < u16(first); i += 1) if (u16(first + 2 + i * 12) === 0x8825) return true;
    } catch {
      // A damaged block holds nothing readable.
    }
  }
  return false;
}

/** Looks through the certificates folder: usable files, and what is wrong with the others. */
export function inspectCertificates() {
  const names = readdirSync(folder).filter((name) => !name.startsWith('.') && name !== 'README.md');
  const usable = names.filter((name) => /\.(jpe?g|png|webp|pdf)$/i.test(name));
  const read = usable.map((name) => ({ name, data: readFileSync(folder + name) }));
  return {
    usable,
    unsupported: names.filter((name) => !usable.includes(name)),
    withLocation: read
      .filter(({ name, data }) => !/\.pdf$/i.test(name) && hasLocation(data))
      .map(({ name }) => name),
    large: read.filter(({ data }) => data.length > 1.5 * 1024 * 1024).map(({ name }) => name),
  };
}

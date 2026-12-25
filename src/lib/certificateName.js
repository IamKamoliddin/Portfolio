/** '2027-05 - Name - Issuer.jpg' -> { date, title, issuer }. Every part but the name is optional. */
export function readCertificateName(fileName) {
  const parts = fileName
    .normalize('NFC')
    .replace(/\.[^.]+$/, '')
    .split(/\s+[-–—]\s+/)
    .map((part) => part.trim());
  const date = parts.length > 1 && /^\d{4}(-(0[1-9]|1[0-2]))?$/.test(parts[0]) ? parts.shift() : '';
  // The issuer comes last, so the name itself may contain a dash.
  const issuer = parts.length > 1 ? parts.pop() : '';
  return { date, title: parts.join(' - '), issuer };
}

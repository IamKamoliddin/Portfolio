import { Box, ChartColumn, Code, Database, Palette, Server, Sheet, Sparkles } from 'lucide-react';
import { brandPaths } from '../lib/brandPaths.js';

// Neutral symbols for logos that are not freely licensed (Excel, VS Code) or
// that turn unreadable at icon size (MySQL).
const lucideIcons = {
  excel: Sheet,
  vscode: Code,
  mysql: Database,
  charts: ChartColumn,
  ai: Sparkles,
  cube: Box,
  styles: Palette,
  server: Server,
};

export default function TechIcon({ name, className = 'size-5' }) {
  const Lucide = lucideIcons[name];
  if (Lucide) return <Lucide className={className} aria-hidden="true" />;
  if (!brandPaths[name]) return null;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d={brandPaths[name]} />
    </svg>
  );
}

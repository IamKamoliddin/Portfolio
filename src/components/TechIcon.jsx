import {
  Box,
  ChartColumn,
  ChartColumnBig,
  ChartLine,
  ChartScatter,
  Code,
  Coffee,
  Database,
  LayoutDashboard,
  Palette,
  Server,
  Sheet,
  Sparkles,
  SquareTerminal,
  Table2,
} from 'lucide-react';
import { brandPaths } from '../lib/brandPaths.js';

// Neutral symbols for logos that are not freely licensed (Excel, VS Code, Java, Power BI) or
// that turn unreadable at icon size (MySQL).
const lucideIcons = {
  excel: Sheet,
  vscode: Code,
  mysql: Database,
  java: Coffee,
  sql: SquareTerminal,
  sheets: Table2,
  powerbi: ChartColumnBig,
  tableau: LayoutDashboard,
  matplotlib: ChartLine,
  seaborn: ChartScatter,
  charts: ChartColumn,
  ai: Sparkles,
  cube: Box,
  styles: Palette,
  server: Server,
};

export default function TechIcon({ name, className = 'size-5' }) {
  const Lucide = lucideIcons[name];
  if (Lucide) return <Lucide className={className} aria-hidden="true" />;
  if (name === 'csharp') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M10.6 7.6A5.6 5.6 0 1 0 10.6 16.4" />
        <path d="M16 7.2 14.9 16.8M20.3 7.2 19.2 16.8M13.4 10.2H22M13 13.8H21.6" strokeWidth="1.9" />
      </svg>
    );
  }
  if (!brandPaths[name]) return null;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d={brandPaths[name]} />
    </svg>
  );
}

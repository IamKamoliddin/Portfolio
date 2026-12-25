import { skillCategories } from '../data/skills.js';

/**
 * Icon and color for each tool a project lists, by name. Skills come from
 * skills.js; the rest are tools that only appear in projects.
 */
export const tools = {
  ...Object.fromEntries(skillCategories.flatMap(({ skills }) => skills.map((skill) => [skill.name, skill]))),
  Matplotlib: { icon: 'charts', color: '#e2672e' },
  'Data Analytics': { icon: 'charts', color: '#e2672e' },
  AI: { icon: 'ai', color: '#8a5cf0' },
  'Gemini API': { icon: 'ai', color: '#8a5cf0' },
  'Three.js': { icon: 'cube', color: '#3b62ea' },
  'Tailwind CSS': { icon: 'styles', color: '#17a2c4' },
  'Node.js': { icon: 'server', color: '#3b9a4b' },
  Express: { icon: 'server', color: '#7380a8' },
};

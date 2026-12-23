/**
 * Skill categories. `icon` is a key from src/components/TechIcon.jsx.
 * "Used in" links are worked out from the `technologies` lists in projects.js,
 * matched by name, so spell a skill the same way in both files.
 */
export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Kotlin', icon: 'kotlin' },
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    skills: [
      { name: 'Excel', icon: 'excel' },
      { name: 'Pandas', icon: 'pandas' },
      { name: 'NumPy', icon: 'numpy' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'React', icon: 'react' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    skills: [{ name: 'MySQL', icon: 'mysql' }],
  },
  {
    id: 'tools',
    title: 'Tools',
    wide: true, // spans two columns
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Jupyter Notebook', icon: 'jupyter' },
    ],
  },
];

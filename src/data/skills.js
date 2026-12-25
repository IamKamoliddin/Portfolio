/**
 * Skill categories. `icon` is a key from src/components/TechIcon.jsx
 * and `color` lights up its keycap.
 * "Used in" links are worked out from the `technologies` lists in projects.js,
 * matched by name, so spell a skill the same way in both files.
 */
export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    skills: [
      { name: 'Python', icon: 'python', color: '#4b8bd6' },
      { name: 'JavaScript', icon: 'javascript', color: '#e8c91c' },
      { name: 'Kotlin', icon: 'kotlin', color: '#9a6bff' },
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    skills: [
      { name: 'Excel', icon: 'excel', color: '#2fa36b' },
      { name: 'Pandas', icon: 'pandas', color: '#7f6bff' },
      { name: 'NumPy', icon: 'numpy', color: '#4d9fe0' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: [
      { name: 'HTML', icon: 'html', color: '#f0652f' },
      { name: 'CSS', icon: 'css', color: '#3f8cf0' },
      { name: 'React', icon: 'react', color: '#2fb8dd' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    skills: [{ name: 'MySQL', icon: 'mysql', color: '#e58e1a' }],
  },
  {
    id: 'tools',
    title: 'Tools',
    wide: true, // spans two columns
    skills: [
      { name: 'Git', icon: 'git', color: '#f0583a' },
      { name: 'GitHub', icon: 'github', color: '#8b93b8' },
      { name: 'VS Code', icon: 'vscode', color: '#2d95e8' },
      { name: 'Jupyter Notebook', icon: 'jupyter', color: '#f08a2c' },
    ],
  },
];

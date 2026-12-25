/**
 * Skill categories. `icon` is a key from src/components/TechIcon.jsx
 * and `color` lights up its keycap.
 * `learning: true` marks a tool you are still learning. Delete it once you know the tool.
 * "Used in" links are worked out from the `technologies` lists in projects.js,
 * matched by name, so spell a skill the same way in both files.
 */
export const skillCategories = [
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    skills: [
      { name: 'Excel', icon: 'excel', color: '#2fa36b' },
      { name: 'Google Sheets', icon: 'sheets', color: '#1fb0a4' },
      { name: 'Power BI', icon: 'powerbi', color: '#f0bd1c' },
      { name: 'Tableau', icon: 'tableau', color: '#ee7a45' },
      { name: 'Pandas', icon: 'pandas', color: '#7f6bff' },
      { name: 'NumPy', icon: 'numpy', color: '#4d9fe0' },
      { name: 'Matplotlib', icon: 'matplotlib', color: '#2fb8dd' },
      { name: 'Seaborn', icon: 'seaborn', color: '#ec6f9c' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    skills: [
      { name: 'Python', icon: 'python', color: '#4b8bd6' },
      { name: 'JavaScript', icon: 'javascript', color: '#e8c91c' },
      { name: 'Java', icon: 'java', color: '#ee5f4b' },
      { name: 'C#', icon: 'csharp', color: '#35b07a' },
      { name: 'Kotlin', icon: 'kotlin', color: '#9a6bff' },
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
    skills: [
      { name: 'SQL', icon: 'sql', color: '#8f7bf0' },
      { name: 'MySQL', icon: 'mysql', color: '#e58e1a' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: [
      { name: 'Git', icon: 'git', color: '#f0583a' },
      { name: 'GitHub', icon: 'github', color: '#8b93b8' },
      { name: 'VS Code', icon: 'vscode', color: '#2d95e8' },
      { name: 'Jupyter Notebook', icon: 'jupyter', color: '#f08a2c' },
    ],
  },
];

/**
 * Projects, in display order.
 *
 * - tone: color behind the picture, 'lapis' | 'plum' | 'rose' | 'indigo'.
 * - githubUrl / liveUrl: full URL, or null to hide the button.
 * - image: path in public/, e.g. '/images/projects/electromart.png'. While it
 *   is null, the drawn `preview` ('sales' | 'platform') is used.
 * - imageZoom: enlarges `image` to trim empty margins, e.g. 1.2.
 * - parts: true puts Lumina's features around its picture instead of the tools.
 * - shots: optional pictures of a site in a browser and on a phone, per theme.
 * - screenshots: [{ src: '/images/projects/one.png', alt: 'What it shows' }]
 * - status: optional label, e.g. 'Concept'.
 * - details.featuresTitle: optional heading for the list, 'Key features' if left out.
 * - Empty fields in `details` are left out of the details view.
 */
export const projects = [
  {
    id: 'electromart',
    tone: 'lapis',
    title: 'ElectroMart — Sales Analytics',
    category: 'Data Analytics',
    status: 'In progress',
    description:
      'A sales analytics project I’m building step by step, from the database up. It will cover revenue, profitability, customer behaviour, and regional sales performance.',
    technologies: ['Python', 'MySQL', 'Excel', 'Pandas', 'Matplotlib'],
    image: null,
    preview: 'sales',
    githubUrl: null,
    liveUrl: null,
    details: {
      overview:
        'ElectroMart is a sales analytics project in progress. I’ve started with the MySQL database, and the analysis comes next.',
      problem:
        'Sales records on their own don’t explain how a business is doing. Revenue, profit, customers and regions each tell part of the story, and they need to be read together.',
      solution:
        'The plan is to work through the sales data by theme, using MySQL and Excel alongside Python, with Pandas for preparation and Matplotlib for charts.',
      featuresTitle: 'What it will cover',
      features: [
        'Business performance and revenue analysis',
        'Profitability analysis',
        'Customer behaviour analysis',
        'Regional sales comparison',
      ],
      lessons: [],
    },
    screenshots: [],
  },
  {
    id: 'lumina',
    tone: 'plum',
    title: 'Lumina — Student Productivity App',
    category: 'Full-Stack Web Development',
    status: null,
    description:
      'A study platform that brings a student’s calendar, tasks, reading, focus sessions, and an AI study assistant together in one place.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL', 'Gemini API'],
    image: '/images/projects/lumina.jpg',
    imageZoom: 1.18,
    parts: true,
    preview: null,
    githubUrl: null,
    liveUrl: null,
    details: {
      overview:
        'Lumina is a web app for students. After signing in, you plan your week, track tasks, read books and run focus sessions from a single dashboard.',
      problem:
        'Study tools are scattered. The schedule is in one app, books are in another and the AI assistant is in a third, so none of them sees the whole picture.',
      solution:
        'One React app backed by an Express API and a MySQL database. The AI assistant uses the student’s own books, events, tasks and focus time as context.',
      features: [
        'Study calendar and task list',
        'Digital library with a built-in e-book reader',
        'Focus timer and leaderboard',
        'AI study assistant that knows your study context',
        'Accounts, notifications and an admin panel',
      ],
      lessons: [],
    },
    screenshots: [],
  },
  {
    id: 'portfolio',
    tone: 'rose',
    title: 'Personal Portfolio',
    category: 'Web Development',
    status: 'This website',
    description:
      'A modern personal portfolio designed to present my background, technical skills, projects, and professional journey.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Three.js'],
    image: null,
    preview: null,
    shots: {
      light: {
        wide: '/images/projects/portfolio-light.webp',
        phone: '/images/projects/portfolio-phone-light.webp',
      },
      dark: {
        wide: '/images/projects/portfolio-dark.webp',
        phone: '/images/projects/portfolio-phone-dark.webp',
      },
    },
    githubUrl: null,
    liveUrl: null,
    details: {
      overview:
        'The site you are looking at. It is a single page built with React and Tailwind CSS that brings my background, skills and projects together.',
      problem:
        'A CV lists skills but can’t show them in use. I wanted one place where someone can see who I am, what I work with and what I have built.',
      solution:
        'A fast, responsive page where all content lives in a few data files, so new projects and milestones can be added without touching the layout.',
      features: [
        'Interactive 3D opening scene built with Three.js',
        'Dark and light themes that remember your choice',
        'Skills linked to the projects that use them',
        'Keyboard command menu',
        'Layouts for phone, tablet and desktop',
        'Support for reduced-motion preferences',
      ],
      lessons: [],
    },
    screenshots: [],
  },
  {
    id: 'ai-analytics-platform',
    tone: 'indigo',
    title: 'AI-Powered Data Analytics Platform',
    category: 'Startup / Data Analytics',
    status: 'Concept',
    description:
      'An ambitious platform concept designed to simplify data analysis and help users transform raw datasets into meaningful business insights.',
    technologies: ['Python', 'AI', 'Data Analytics'],
    image: null,
    preview: 'platform',
    githubUrl: null,
    liveUrl: null,
    details: {
      overview:
        'A startup idea I am exploring: a platform that takes a raw dataset and helps people reach useful business insights. It is a concept, not a released product.',
      problem:
        'Many people have data they could learn from, but not the technical background that analysis usually requires.',
      solution: 'Use AI to simplify the steps between a raw dataset and an insight someone can act on.',
      features: [
        'Planned: start from a raw dataset',
        'Planned: AI-assisted analysis',
        'Planned: results explained as business insights',
      ],
      lessons: [],
    },
    screenshots: [],
  },
];

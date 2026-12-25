/**
 * Timeline entries, oldest first. Mark anything that has not happened yet with
 * `upcoming: true` so it is drawn as a goal, not an achievement.
 * `scene` picks the picture in the gateway: start, foundations, data or ahead
 * (see components/JourneyScene.jsx). Leave it out for no picture.
 * `topics` are the short tags under the text.
 */
export const journey = [
  {
    period: '2024',
    scene: 'start',
    title: 'Starting out',
    description:
      'Started my university journey and explored the world of programming and information technology.',
    topics: ['Programming', 'Information technology'],
  },
  {
    period: '2025',
    scene: 'foundations',
    title: 'Building foundations',
    description: 'Developed my programming foundations and explored web development.',
    topics: ['Programming foundations', 'Web development'],
  },
  {
    period: '2026',
    scene: 'data',
    title: 'Practical work',
    description:
      'Focused on practical projects, Data Analytics, databases, and modern development technologies.',
    topics: ['Data Analytics', 'Databases', 'Practical projects'],
  },
  {
    period: 'Future',
    scene: 'ahead',
    title: 'Where I’m heading',
    description:
      'Continue developing my skills, building meaningful projects, and pursuing international opportunities.',
    topics: ['New skills', 'Meaningful projects', 'International opportunities'],
    upcoming: true,
  },
];

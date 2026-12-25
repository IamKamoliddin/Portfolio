/**
 * Everything personal on the site lives here.
 * Anything set to `null` has not been provided yet: the site shows a tidy
 * "coming soon" state instead of a broken link. Run `npm run check:content`
 * to list what is still missing.
 */
export const personalInfo = {
  name: 'Kamoliddin Rajabov',
  firstName: 'Kamoliddin',
  lastName: 'Rajabov',
  initials: 'KR',
  role: 'Aspiring Data Analyst & Developer',

  location: {
    city: 'Tashkent',
    country: 'Uzbekistan',
    timeZone: 'Asia/Tashkent',
    latitude: 41.31,
    longitude: 69.24,
  },

  // Set `show` to false to hide the indicator in the hero.
  availability: {
    show: true,
    label: 'Open to international opportunities',
  },

  hero: {
    headline: 'Building things, analyzing data, and exploring technology.',
    description:
      'I’m an IT student passionate about Data Analytics and Software Development. I enjoy transforming ideas into practical solutions and continuously exploring the world of technology.',
  },

  // Your photo: save it as public/images/portrait.jpg (portrait crop, about
  // 900 x 1200 px), then set src to '/images/portrait.jpg'.
  portrait: {
    src: '/images/portrait.jpg',
    // The same photo without its background, for the 3D portal. Set it to
    // null after changing the photo, until you have a new cutout.
    cutout: '/images/portrait-cutout.webp',
    alt: 'Portrait of Kamoliddin Rajabov',
  },

  // Your CV: save it as public/cv.pdf, then set this to '/cv.pdf'.
  // The Download CV button stays hidden while this is null.
  cvUrl: null,

  // Full URLs, for example 'https://github.com/your-username'.
  links: {
    email: 'rajabovkamoliddin57@gmail.com', // address only
    github: 'https://github.com/IamKamoliddin',
    linkedin: 'https://www.linkedin.com/in/kamoliddin-rajabov-4911283a1/',
    telegram: 'https://t.me/MURajabov1',
  },

  // Contact form endpoint. The VITE_CONTACT_ENDPOINT environment variable
  // takes priority over this value. While neither is set, the form is hidden
  // and the contact section shows your links only. See README.md for setup.
  contactFormEndpoint: null,

  // Public address once deployed, for example 'https://example.com'.
  // On Vercel this is detected automatically if left as null.
  siteUrl: null,

  about: {
    paragraphs: [
      'I’m an IT student passionate about technology, data, and software development. I study Information Technology at Millat Umidi University in Tashkent, and that is where my journey into programming began.',
      'What keeps me interested is the problem-solving. A raw dataset or an empty code editor both start as a question, and I like working through it until there is something practical at the end.',
      'I’m still early in my path and I treat it that way: I keep learning, and I build projects to test what I’ve learned. In the long run I want to work with international teams and create solutions that make a meaningful difference.',
    ],
    // Words of the first paragraph shown in color.
    highlights: ['technology', 'data', 'software development', 'Millat Umidi University'],
    // Shown as tiles under the text. Icons: study, interests, learning, travel.
    // The globe above them uses `location`.
    facts: [
      { icon: 'study', field: 'Studying', value: 'Information Technology' },
      { icon: 'interests', field: 'Interests', value: 'Data analytics, software and web development, AI' },
      { icon: 'learning', field: 'Learning', value: 'Always' },
      { icon: 'travel', field: 'Open to', value: 'International opportunities' },
    ],
  },

  education: {
    university: 'Millat Umidi University',
    field: 'Information Technology',
    degree: 'Bachelor’s degree',
    status: 'In progress',
    location: 'Tashkent, Uzbekistan',
    start: '2024',
  },

  contact: {
    headline: 'Have an idea? Let’s build something meaningful.',
    intro: 'A project, a role, or a question about my work: I’d be glad to hear from you.',
  },

  seo: {
    description:
      'Portfolio of Kamoliddin Rajabov, an IT student in Tashkent, Uzbekistan working on data analytics and software development projects.',
  },
};

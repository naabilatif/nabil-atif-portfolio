export const PROFILE = {
  name: 'NABIL ATIF',
  roleLine: 'FULL-STACK DEVELOPER | FRONT-END DEVELOPER',
  heroIntro:
    'Building modern, creative and responsive digital experiences through clean code and innovative design.',
  aboutBio:
    'I am a passionate web developer interested in creating modern websites and powerful digital experiences. I enjoy building clean interfaces, solving problems and continuously learning new technologies.',
  phone: '077408615',
  email: 'naabil.atif@gmail.com',
  portraitCutout: '/assets/nabil_cutout.webp',
  heroWorkspaceBg: '/assets/hero_workspace.webp',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/naabilatif',
      placeholderNote: 'Add your GitHub profile URL in src/data/portfolioData.js',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: '',
      placeholderNote: 'Add your LinkedIn profile URL in src/data/portfolioData.js',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: '',
      placeholderNote: 'Add your Instagram profile URL in src/data/portfolioData.js',
    },
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'skills', label: 'SKILLS', href: '#skills' },
  { id: 'projects', label: 'PROJECTS', href: '#projects' },
  { id: 'experience', label: 'EXPERIENCE', href: '#experience' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export const SKILLS_DATA = {
  frontend: [
    {
      id: 'html5',
      name: 'HTML5',
      level: 95,
      focus: 'Semantic structure, accessibility, and clean document architecture.',
      accent: '#E34F26',
    },
    {
      id: 'css3',
      name: 'CSS3',
      level: 92,
      focus: 'Modern layouts with Flexbox, Grid, smooth motion, and responsive styling.',
      accent: '#264DE4',
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      level: 94,
      focus: 'Rapid design systems, consistent spacing, and fluid responsive interfaces.',
      accent: '#38BDF8',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      level: 90,
      focus: 'ES6+ logic, interactive UI state, asynchronous APIs, and DOM performance.',
      accent: '#F7DF1E',
    },
    {
      id: 'react',
      name: 'React.js',
      level: 90,
      focus: 'Reusable component architecture, custom hooks, and stateful user flows.',
      accent: '#61DAFB',
    },
    {
      id: 'nextjs',
      name: 'Next.js',
      level: 85,
      focus: 'App routing, fast page delivery, SEO-ready rendering, and full-stack pages.',
      accent: '#E2E8F0',
    },
  ],
  backend: [
    {
      id: 'nodejs',
      name: 'Node.js',
      level: 84,
      focus: 'JavaScript runtime for scalable server logic, tooling, and API services.',
      accent: '#68A063',
    },
    {
      id: 'express',
      name: 'Express.js',
      level: 82,
      focus: 'Clean RESTful routing, middleware pipelines, and structured backend APIs.',
      accent: '#CBD5E1',
    },
  ],
};

export const PROJECTS_DATA = [];

export const INSPIRATIONAL_QUOTE = {
  arabic:
    'لا تستعجل الوصول، فالأشياء العظيمة تحتاج إلى وقت، والأحلام الكبيرة تحتاج إلى أشخاص يؤمنون بها حتى في أصعب اللحظات. لا تقارن بدايتك بنهاية الآخرين، ولا تسمح لبطء خطواتك أن يجعلك تشك في قدرتك على الوصول.',
  english:
    "Do not rush the journey. Great things take time, and big dreams need people who believe in them even in the hardest moments. Never compare your beginning to someone else's ending, and never let the slowness of your steps make you doubt your ability to arrive.",
};

export const EXPERIENCE_TIMELINE = [
  {
    index: '01',
    title: 'Front-End Development',
    period: 'Core Focus',
    description:
      'Crafting clean, semantic HTML5 and CSS3 layouts enhanced with Tailwind CSS, JavaScript, React.js, and Next.js for smooth, responsive interfaces across all screen sizes.',
    topics: ['HTML5', 'CSS3', 'Tailwind CSS', 'React.js'],
  },
  {
    index: '02',
    title: 'Back-End Development',
    period: 'Server Side',
    description:
      'Building reliable server-side logic and RESTful APIs using Node.js and Express.js, connecting modern user interfaces with structured backend workflows.',
    topics: ['Node.js', 'Express.js', 'REST APIs', 'JavaScript'],
  },
  {
    index: '03',
    title: 'Personal Projects',
    period: 'Hands-On Practice',
    description:
      'Turning ideas into complete web applications to sharpen layout precision, problem-solving, component reusability, and full-stack integration.',
    topics: ['UI Architecture', 'Responsive Builds', 'Clean Code'],
  },
  {
    index: '04',
    title: 'Continuous Learning',
    period: 'Ongoing Growth',
    description:
      'Refining core JavaScript fundamentals, modern React patterns, performance optimization, and accessible web standards through consistent daily practice.',
    topics: ['Problem Solving', 'Performance', 'Best Practices'],
  },
  {
    index: '05',
    title: 'New Technologies',
    period: 'Always Exploring',
    description:
      'Staying curious about evolving web frameworks, modern full-stack architectures, and better ways to deliver fast, memorable digital experiences.',
    topics: ['Next.js', 'Modern Tooling', 'Creative UI'],
  },
];

/**
 * Central portfolio content.
 * Edit this file to update your profile, skills, education, projects, and links.
 * Keep optional collections empty until you have real information to publish.
 */
export const portfolio = {
  name: 'Riaj Hasan Pranto',
  shortName: 'Riaj Hasan',
  initials: 'RP',
  role: 'Software Engineer',
  focus: 'Full-Stack Web Development',
  location: 'Bangladesh',
  photo: '/images/profile-placeholder.jpeg',
  tagline:
    'Building thoughtful web experiences with modern JavaScript technologies.',
  introduction:
    'I am a Computer Science and Engineering graduate from Jashore University of Science and Technology. I enjoy solving problems, building web applications, and continuously improving the way I design and develop software.',
  about: [
    'My current focus is full-stack web development. I work with React on the frontend and Node.js, Express, and database technologies on the backend. I am also exploring Astro for fast, content-focused websites.',
    'I value clear architecture, maintainable code, practical problem-solving, and understanding why a solution works—not just making it work. Outside development, I enjoy learning new concepts and improving my competitive programming fundamentals.',
  ],

  // These links are based on the public profile handles already supplied.
  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/RiajHasan25',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/riaj-hasan-pranto-15197917b/',
      icon: 'linkedin',
    },
    {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/RiajHasan17/',
      icon: 'leetcode',
    },
    {
      label: 'HackerRank',
      href: 'https://www.hackerrank.com/profile/Pranto',
      icon: 'hackerrank',
    },
  ],

  // This is independent project work, not a claim of paid employment.
  experience: [
    {
      role: 'Independent Development',
      organization: 'Personal projects and continuous learning',
      period: 'Ongoing',
      description:
        'Designing and developing practical web applications while strengthening frontend, backend, and software engineering fundamentals.',
      highlights: [
        'Building React interfaces and reusable UI components.',
        'Developing REST APIs with Node.js, Express, and MongoDB.',
        'Practising maintainable project structure, validation, and deployment workflows.',
      ],
    },
  ],

  skillGroups: [
    {
      name: 'Frontend Development',
      description: 'User interfaces and responsive web experiences',
      skills: [
        'JavaScript',
        'React',
        'Astro',
        'Tailwind CSS v4',
        'HTML5',
        'CSS3',
      ],
    },
    {
      name: 'Backend Development',
      description: 'Server-side application development',
      skills: [
        'Node.js',
        'Express.js',
        'REST APIs',
        'Authentication',
        'Mongoose',
      ],
    },
    {
      name: 'Databases',
      description: 'Data modelling and persistence',
      skills: ['MongoDB'],
    },
    {
      name: 'Programming and Tools',
      description: 'Problem-solving and everyday development tools',
      skills: ['C++', 'Python', 'Git', 'GitHub', 'Vite'],
    },
  ],

  projects: [
    {
      name: 'HireLytic',
      subtitle: 'MERN job management application',
      monogram: 'HL',
      description:
        'A full-stack job management application focused on organizing job records and presenting useful information through a dashboard.',
      status: 'Personal project',
      technologies: [
        'React',
        'Node.js',
        'Express 5',
        'MongoDB',
        'Mongoose',
        'TanStack Query',
        'Tailwind CSS',
      ],
      highlights: [
        'REST API structure with Express and MongoDB.',
        'Frontend data management with TanStack Query.',
        'Job status tracking and dashboard-oriented UI.',
      ],
      repository: 'https://github.com/RiajHasan25/Hirelytic',
      repositoryLabel: 'View repository',
    },
    {
      name: 'Pizza Ordering Interface',
      subtitle: 'React application with cart state management',
      monogram: 'PZ',
      description:
        'A pizza ordering interface built to practise product browsing, cart interactions, application state, and a consistent component structure.',
      status: 'Learning project',
      technologies: ['React', 'Redux Toolkit', 'React Router', 'Tailwind CSS'],
      highlights: [
        'Reusable menu and cart components.',
        'Centralized cart state and quantity updates.',
        'Responsive interface for browsing and order review.',
      ],
      repository: '',
      repositoryLabel: '',
    },
  ],

  education: [
    {
      institution: 'Jashore University of Science and Technology',
      qualification: 'Computer Science and Engineering',
      period: 'Graduate',
      description:
        'Academic background in computer science, programming, and software development.',
    },
  ],

  // Add real entries here when you are ready; empty collections stay hidden.
  publications: [],
  honors: [],
  references: [],

  // Add your PDF at public/files/resume.pdf, then set this to 'files/resume.pdf'.
  resumeFile: '',
};

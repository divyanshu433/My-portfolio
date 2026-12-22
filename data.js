const portfolio = {
  leetcode: { solved: '400+', language: 'Java', url: 'https://leetcode.com/u/divyanshulogn/' },
  skills: {
    Development: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Tailwind CSS', 'Node.js', 'Express.js', 'EJS', 'REST APIs', 'MySQL', 'Git', 'GitHub'],
    Creative: ['Graphic Design', 'UI/UX Design', 'Figma', 'Canva']
  },
  projects: [
    {
      title: 'Netflix Clone',
      description: 'A recreation of the Netflix landing page with a membership signup form, a grid of trending titles and a frequently asked questions section.',
      stack: [], repo: 'https://github.com/divyanshu433/WebDevlopment/tree/main/14_Netflix_clone', demo: '',
      gallery: ['Landing page', 'Trending Now', 'Frequently asked questions']
        .map((caption, i) => ({ src: 'assets/netflix/' + (i + 1) + '.webp', caption }))
    },
    {
      title: 'Capacity Connect',
      description: 'A learning management system where trainers publish courses and share resources, students enroll and study, and administrators manage users and courses.',
      stack: ['Node.js', 'Express.js', 'EJS', 'MySQL2', 'Bootstrap 5.3', 'bcryptjs'],
      repo: 'https://github.com/divyanshu433/Capacity_Connect', demo: '',
      gallery: [
        'Home · Light theme', 'Home · Dark theme', 'Admin · Platform overview',
        'Admin · User directory', 'Admin · Course moderation', 'Trainer · Published courses',
        'Trainer · Create a course', 'Trainer · Manage learning materials',
        'Student · Course catalog', 'Student · Enrolled courses', 'Student · Study room'
      ].map((caption, i) => ({ src: 'assets/capacity/' + (i + 1) + '.webp', caption }))
    }
  ],
  background: {
    Education: 'Inderprastha Engineering College (IPEC) · AKTU',
    Experience: '', Activities: '', Achievements: '', Certifications: '', Extracurriculars: ''
  },
  cv: ''
}
const skillNotes = {
  HTML: 'Give a page meaningful headings, landmarks and form labels.',
  CSS: 'Adapt layouts, typography and motion to different screens.',
  JavaScript: 'Connect user input to changes on the page.',
  Bootstrap: 'Build responsive layouts with a grid and reusable components.',
  'Tailwind CSS': 'Apply consistent spacing and colors with utility classes.',
  'Node.js': 'Run JavaScript on the server to handle requests and data.',
  'Express.js': 'Route requests and validate input before processing it.',
  EJS: 'Render HTML templates using data from the server.',
  'REST APIs': 'Connect an interface to server resources through HTTP requests.',
  MySQL: 'Organize related data in tables and query it with SQL.',
  Git: 'Track changes and experiment safely on separate branches.',
  GitHub: 'Share code and review changes through pull requests.',
  'Graphic Design': 'Use contrast, type and composition to guide the eye.',
  'UI/UX Design': 'Map the steps from a visitor’s first click to a completed task.',
  Figma: 'Prototype screen flows and refine reusable interface components.',
  Canva: 'Prepare visual assets for different formats and channels.'
}

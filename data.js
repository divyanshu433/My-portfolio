const portfolio = {
  availability: 'both', // ask, internships, freelance, both, closed or hidden
  leetcode: { solved: '400+', language: 'Java', url: 'https://leetcode.com/u/divyanshulogn/' },
  skills: {
    Development: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Node.js', 'Express.js', 'EJS', 'REST APIs', 'MySQL', 'Git', 'GitHub', 'MongoDB'],
    Creative: ['Graphic Design', 'UI/UX Design', 'Figma', 'Canva']
  },
  projects: [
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
    },
    {
      title: 'NumPop',
      description: 'NumPop is a creative calculator with animated interactions, customizable themes, and hidden Easter eggs, built using HTML, CSS, and JavaScript.',
      stack: ['HTML', 'CSS', 'JavaScript'],
      repo: 'https://github.com/divyanshu433/NumPop-more-than-a-Calculator', demo: 'https://numpop.divyanshuu.workers.dev/',
      gallery: ['Start Screen', 'Easter eggs', 'Shortcuts', 'Football easter egg'].map((caption, i) => ({ src: 'assets/numPop/' + (i + 1) + '.webp', caption }))
    },
    {
      title: 'Simon Game',
      description: 'Watch the colored blocks light up, then repeat the sequence in order. Each level adds another step to remember.',
      stack: ['HTML', 'CSS', 'JavaScript'],
      repo: 'https://github.com/divyanshu433/Simon--Game',
      demo: 'https://simon-game.divyanshuu.workers.dev/',
      gallery: ['Start screen', 'Level 5', 'Game over · Score 50']
        .map((caption, i) => ({ src: 'assets/simon/' + (i + 1) + '.webp', caption }))
    },
    {
      title: 'Netflix Clone',
      description: 'A recreation of the Netflix landing page with a membership signup form, a grid of trending titles and a frequently asked questions section.',
      stack: ['HTML', 'CSS'], repo: 'https://github.com/divyanshu433/Netflix_Clone', demo: 'https://netflix-clone.divyanshuu.workers.dev/',
      gallery: ['Landing page', 'Trending Now', 'Frequently asked questions']
        .map((caption, i) => ({ src: 'assets/netflix/' + (i + 1) + '.webp', caption }))
    },
    {
      title: 'Random Colour Generator',
      description: 'Generate a random colour with one click and see the swatch alongside its exact RGB value.',
      stack: ['HTML', 'CSS', 'JavaScript'],
      repo: 'https://github.com/divyanshu433/Random_color_generator',
      demo: 'https://random-color-generator.divyanshuu.workers.dev/',
      gallery: [
        { src: 'assets/colour/2.webp', caption: 'Initial screen' },
        { src: 'assets/colour/1.webp', caption: 'Generated colour · rgb(28, 232, 173)' }
      ]
    },
    {
      title: 'Spotify Clone',
      description: 'A static recreation of Spotify’s desktop interface with a library sidebar, playlist cards and a playback bar.',
      stack: ['HTML', 'CSS'],
      repo: 'https://github.com/divyanshu433/Spotify_clone',
      demo: 'https://spotify-clone.divyanshuu.workers.dev/',
      gallery: [
        { src: 'assets/spotify/1.webp', caption: 'Home and recently played' },
        { src: 'assets/spotify/2.webp', caption: 'Music charts and playlists' }
      ]
    }
  ],
  background: {
    // Education: 'Inderprastha Engineering College (IPEC) · AKTU',
    Experience: '', Activities: '', Achievements: '', Certifications: '', Extracurriculars: ''
  },
  cv: 'assets/resume.pdf'
}
const skillNotes = {
  HTML: 'Give a page meaningful headings, landmarks and form labels.',
  CSS: 'Adapt layouts, typography and motion to different screens.',
  JavaScript: 'Connect user input to changes on the page.',
  Bootstrap: 'Build responsive layouts with a grid and reusable components.',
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
  Canva: 'Prepare visual assets for different formats and channels.',
  MongoDB: 'Store and manage data using NoSQL databases.'
}

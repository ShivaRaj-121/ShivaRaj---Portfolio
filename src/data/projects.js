export const projects = [
  {
  id: 'printdrop',
  year: '2026',
  title: 'PrintDrop — Secure Print Job Submission Platform',
  description:
    'A full-stack application that lets customers send print jobs to local shops through QR code-based sessions, while shop owners review and manage submissions.',
  points: [
    'Built responsive React.js interfaces for customer uploads and shop-side print job management.',
    'Developed Django REST Framework APIs for shop registration, customer sessions, uploads, and job management.',
    'Implemented encrypted file storage using AES-256-GCM with a unique encryption key for each file.',
    'Protected customer sessions by storing token hashes and added JWT authentication and shop-level access controls.',
    'Added PDF, JPG, and PNG validation, print options, configurable 24-hour expiry, and automated cleanup of expired files.',
  ],
  stack: [
    { name: 'React.js', icon: 'devicon-react-original colored' },
    { name: 'Django REST', icon: 'devicon-django-plain colored' },
    { name: 'Python', icon: 'devicon-python-plain colored' },
    { name: 'JWT', icon: 'devicon-json-plain colored' },
  ],
  tags: ['AES-256-GCM', 'File Security', 'Print Management'],
},

  {
    id: 'health-ai',
    year: '2026',
    title: 'AI Health Prediction Patient Management System',
    description:
      'A full-stack healthcare application that predicts patient health risk from medical parameters and generates AI-powered medical remarks.',
    points: [
      'Built a responsive patient management interface using React.js, HTML5, CSS3, and Bootstrap.',
      'Developed secure REST APIs for authentication, patient management, health predictions, and CRUD operations using Django REST Framework.',
      'Integrated a Random Forest machine learning model to predict patient health risks from medical parameters.',
      'Implemented Google Gemini AI to generate intelligent medical remarks and personalized health recommendations.',
      'Optimized MySQL database operations and API performance for efficient patient data management.',
    ],
    stack: [
      { name: 'React.js', icon: 'devicon-react-original colored' },
      { name: 'Django REST', icon: 'devicon-django-plain colored' },
      { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
      { name: 'Python', icon: 'devicon-python-plain colored' },
    ],
    tags: ['Machine Learning', 'Gemini AI', 'Healthcare'],
  },

  {
    id: 'movie-booking',
    year: '2026',
    title: 'Movie Ticket Booking Web Application',
    description:
      'A full-stack movie ticket booking platform that enables users to browse movies, book seats, and manage reservations with a responsive interface.',
    points: [
      'Developed user authentication, movie scheduling, seat booking, and booking history features.',
      'Implemented real-time seat availability to prevent duplicate bookings.',
      'Designed normalized MySQL database schemas with optimized SQL queries.',
      'Built complete CRUD functionality for movies, theatres, shows, and bookings using Django.',
      'Created responsive user and admin dashboards for seamless platform management.',
    ],
    stack: [
      { name: 'Django', icon: 'devicon-django-plain colored' },
      { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
      { name: 'Bootstrap', icon: 'devicon-bootstrap-plain colored' },
    ],
    tags: ['Booking System', 'Real-time', 'Admin Dashboard'],
  },

  {
    id: 'portfolio',
    year: '2026',
    title: 'Personal Portfolio Website',
    description:
      'A modern and responsive developer portfolio built using React.js to showcase my skills, projects, education, certifications, and contact information. Successfully deployed on Cloudflare for fast and reliable global access.',
    points: [
      'Designed and developed a modern, fully responsive portfolio using React.js and Vite.',
      'Implemented smooth scrolling, animations, reusable React components, and responsive layouts.',
      'Showcased technical skills, projects, certifications, education, and contact information with an interactive user interface.',
      'Optimized performance, accessibility, and SEO for an enhanced user experience.',
      'Deployed the application on Cloudflare with GitHub integration for automated deployments.',
    ],
    stack: [
      { name: 'React.js', icon: 'devicon-react-original colored' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
      { name: 'HTML5', icon: 'devicon-html5-plain colored' },
      { name: 'CSS3', icon: 'devicon-css3-plain colored' },
      { name: 'Vite', icon: 'devicon-vitejs-plain colored' },
      { name: 'GitHub', icon: 'devicon-github-original' },
      { name: 'Cloudflare', icon: 'devicon-cloudflare-plain-wordmark' },
    ],
    tags: ['Portfolio', 'React.js', 'Cloudflare'],
  },
]
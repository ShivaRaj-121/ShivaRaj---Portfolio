export const projects = [
  {
    id: 'health-ai',
    year: '2026',
    title: 'AI Health Prediction Patient Management System',
    description:
      'A full-stack healthcare application that predicts patient health risk from medical parameters and generates AI-written medical remarks.',
    points: [
      'Responsive patient registration & management UI in React.js, HTML5, CSS3, Bootstrap',
      'Secure REST APIs for auth, patient records, predictions & CRUD via Django REST Framework',
      'Random Forest ML model predicts health risk from patient medical parameters',
      'Google Gemini AI integrated to generate intelligent medical remarks & recommendations',
      'Optimized relational DB operations and API performance for patient records',
    ],
    stack: [
      { name: 'React', icon: 'devicon-react-original colored' },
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
      'A movie ticket booking platform with real-time seat availability, built to prevent duplicate bookings and keep the booking flow reliable.',
    points: [
      'User authentication, movie scheduling, seat booking & booking history',
      'Real-time seat availability mechanism prevents duplicate bookings',
      'Normalized database schemas with optimized SQL queries',
      'Complete CRUD functionality across movies, theatres, shows & bookings',
      'Responsive user and admin interfaces for full platform management',
    ],
    stack: [
      { name: 'Django', icon: 'devicon-django-plain colored' },
      { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
      { name: 'Bootstrap', icon: 'devicon-bootstrap-plain colored' },
    ],
    tags: ['Real-time', 'Session Management', 'Admin Console'],
  },
]

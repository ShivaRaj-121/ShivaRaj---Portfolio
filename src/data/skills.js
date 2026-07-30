// Each icon uses the devicon icon-font class (loaded via CDN in index.html)
export const skillGroups = [
  {
    label: 'Languages',
    accent: 'var(--react-cyan)',
    items: [
      { name: 'Python', icon: 'devicon-python-plain colored' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
    ],
  },
  {
    label: 'Frontend',
    accent: 'var(--react-cyan)',
    items: [
      { name: 'React.js', icon: 'devicon-react-original colored' },
      { name: 'HTML5', icon: 'devicon-html5-plain colored' },
      { name: 'CSS3', icon: 'devicon-css3-plain colored' },
      { name: 'Bootstrap', icon: 'devicon-bootstrap-plain colored' },
      { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain colored' },
    ],
  },
  {
    label: 'Backend',
    accent: 'var(--django-green)',
    items: [
      { name: 'Django', icon: 'devicon-django-plain colored' },
      { name: 'Django REST Framework', icon: 'devicon-django-plain colored' },
    ],
  },
  {
    label: 'Database',
    accent: 'var(--amber)',
    items: [
      { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
      { name: 'SQL', icon: 'devicon-azuresqldatabase-plain colored' },
    ],
  },
  {
    label: 'API & Testing',
    accent: 'var(--violet)',
    items: [
      { name: 'REST APIs', icon: 'devicon-fastapi-plain colored' },
      { name: 'Postman', icon: 'devicon-postman-plain colored' },
      { name: 'JUnit', icon: 'devicon-java-plain colored' },
    ],
  },
  {
    label: 'Tools',
    accent: 'var(--text-secondary)',
    items: [
      { name: 'Git', icon: 'devicon-git-plain colored' },
      { name: 'GitHub', icon: 'devicon-github-original colored' },
      { name: 'Docker', icon: 'devicon-docker-plain colored' },
      { name: 'VS Code', icon: 'devicon-vscode-plain colored' },
    ],
  },
]

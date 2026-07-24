export const projectsData = [
  {
    id: '1',
    title: 'Employee Management System',
    description: 'A full-stack Employee Management System built with Spring Boot, React, and MySQL, featuring JWT authentication and role-based access control. REST APIs follow a Controller-Service-Repository architecture and the app is containerized for production-ready delivery.',
    live_url: null,
    github_url: 'https://github.com/JoshwaBaskar',
    technologies: ['React.js', 'Spring Boot', 'MySQL', 'JWT Authentication', 'Docker', 'Swagger', 'REST APIs'],
    key_features: [
      'Role-Based Authentication',
      'Employee CRUD Operations',
      'Admin Dashboard',
      'Secure Login',
      'REST API Integration',
      'Responsive UI',
      'Docker Deployment',
      'Swagger API Documentation',
    ],
    image_url: '/assets/project_employee_mgmt.png',
    image_urls: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Hire Sense AI',
    description: 'A full-stack AI-powered resume screening application built with TypeScript, React, and Node.js, integrating the Google Gemini API for intelligent candidate evaluation, resume parsing, scoring, and ranking against job descriptions.',
    live_url: null,
    github_url: 'https://github.com/JoshwaBaskar',
    technologies: ['React', 'FastAPI', 'Google Gemini API', 'MongoDB', 'JWT Authentication', 'Tailwind CSS', 'Vector Database'],
    key_features: [
      'AI Resume Parsing',
      'ATS Score',
      'Resume Analysis',
      'Candidate Matching',
      'AI Recommendation Engine',
      'Authentication',
      'Dashboard',
    ],
    image_url: '/assets/project_hire_sense_ai.png',
    image_urls: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Online Payment Fraud Detection',
    description: 'A machine learning system built during a Machine Learning internship at Intrainz that detects fraudulent online payment transactions using Python and scikit-learn, achieving approximately 94% accuracy through careful data preprocessing and feature engineering.',
    live_url: null,
    github_url: 'https://github.com/JoshwaBaskar',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Machine Learning', 'Flask'],
    key_features: [
      'Fraud Prediction',
      'Feature Engineering',
      'Model Training',
      'Data Analysis',
      'Accuracy Evaluation',
      'Secure Transaction Detection',
    ],
    image_url: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80',
    image_urls: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Digital Complaint Management System',
    description: 'A comprehensive web application that streamlines the process of lodging and tracking complaints digitally, featuring complaint registration, real-time status tracking, and an admin dashboard for resolution management.',
    live_url: null,
    github_url: 'https://github.com/JoshwaBaskar',
    technologies: ['React', 'Spring Boot', 'MySQL', 'REST APIs'],
    key_features: [
      'Complaint Registration',
      'Complaint Tracking',
      'Admin Dashboard',
      'Complaint Status Updates',
      'Authentication',
      'Responsive Interface',
    ],
    image_url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80',
    image_urls: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export type CertificateEntry = {
  id: number
  title: string
  organization: string
  issue_date: string | null
  pdf_url: string
  image_url: string | null
  created_at: string
}

export const certificatesData: CertificateEntry[] = [
  {
    id: 1,
    title: 'Foundations of Prompt Engineering',
    organization: 'AWS Training & Certification',
    issue_date: 'March 2026',
    pdf_url: '/assets/aws_prompt_engineering.pdf?v=2',
    image_url: null,
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    title: 'Programming using JAVA',
    organization: 'Infosys Springboard',
    issue_date: null,
    pdf_url: '/assets/infosys_deep_learning.pdf',
    image_url: null,
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    title: 'Introduction to Agentic AI on AWS',
    organization: 'AWS Training & Certification',
    issue_date: null,
    pdf_url: '/assets/aws_agentic_ai.pdf',
    image_url: null,
    created_at: new Date().toISOString(),
  },
  {
    id: 4,
    title: 'Artificial Intelligence',
    organization: 'Infosys Springboard',
    issue_date: null,
    pdf_url: '/assets/cert_artificial_intelligence.pdf',
    image_url: null,
    created_at: new Date().toISOString(),
  },
]

export const techStackData = [
  {
    category: 'Programming Languages',
    technologies: [
      { name: 'Java', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'Python', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'C', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
      { name: 'JavaScript', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'TypeScript', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    ],
  },
  {
    category: 'Frontend',
    technologies: [
      { name: 'React.js', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'HTML5', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'Tailwind CSS', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'Bootstrap', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
    ],
  },
  {
    category: 'Backend',
    technologies: [
      { name: 'Spring Boot', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
      { name: 'FastAPI', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
      { name: 'Node.js', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'REST APIs', logo_url: '/assets/icons/rest_api.svg' },
      { name: 'JWT Auth', logo_url: '/assets/icons/jwt.svg' },
      { name: 'Swagger', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg' },
    ],
  },
  {
    category: 'Databases',
    technologies: [
      { name: 'MySQL', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'MongoDB', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'SQLite', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg' },
    ],
  },
  {
    category: 'Artificial Intelligence',
    technologies: [
      { name: 'TensorFlow', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
      { name: 'Scikit-learn', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg' },
      { name: 'Pandas', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
      { name: 'NumPy', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
      { name: 'Jupyter', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg' },
    ],
  },
  {
    category: 'UI/UX Design',
    technologies: [
      { name: 'Figma', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
      { name: 'Wireframing', logo_url: '/assets/icons/wireframing.svg' },
      { name: 'Prototyping', logo_url: '/assets/icons/prototyping.svg' },
      { name: 'Auto Layout', logo_url: '/assets/icons/auto_layout.svg' },
      { name: 'Design Systems', logo_url: '/assets/icons/design_systems.svg' },
      { name: 'Typography', logo_url: '/assets/icons/typography.svg' },
      { name: 'Color Theory', logo_url: '/assets/icons/color_theory.svg' },
      { name: 'Accessibility', logo_url: '/assets/icons/accessibility.svg' },
      { name: 'Responsive Design', logo_url: '/assets/icons/responsive.svg' },
      { name: 'User Research', logo_url: '/assets/icons/user_research.svg' },
      { name: 'User Flow', logo_url: '/assets/icons/user_flow.svg' },
      { name: 'Journey Mapping', logo_url: '/assets/icons/journey_mapping.svg' },
      { name: 'Info Architecture', logo_url: '/assets/icons/info_architecture.svg' },
      { name: 'Visual Hierarchy', logo_url: '/assets/icons/visual_hierarchy.svg' },
      { name: 'Design Thinking', logo_url: '/assets/icons/design_thinking.svg' },
      { name: 'Interaction Design', logo_url: '/assets/icons/interaction.svg' },
    ],
  },
  {
    category: 'Developer Tools',
    technologies: [
      { name: 'Git', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'GitHub', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { name: 'Docker', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'VS Code', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
      { name: 'Postman', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' },
      { name: 'Android Studio', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg' },
      { name: 'Linux', logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
    ],
  },
]

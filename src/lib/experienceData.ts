export type Experience = {
  role: string
  company: string
  period: string
  points: string[]
}

export const experience: Experience[] = [
  {
    role: 'Android Application Development Intern',
    company: 'National Small Industries Corporation (NSIC)',
    period: 'June 2024 – July 2024',
    points: [
      'Developed Android applications using Java and Android Studio.',
      'Designed responsive mobile user interfaces following Material Design principles.',
      'Built user authentication and input validation.',
      'Implemented SQLite database integration for local data storage.',
      'Worked with Activities, Fragments, Intents, RecyclerView, XML layouts, and Android SDK.',
      'Debugged and optimized applications for performance and usability.',
      'Collaborated on building user-friendly mobile applications with clean architecture and responsive interfaces.',
    ],
  },
  {
    role: 'Machine Learning Intern',
    company: 'Intrainz',
    period: '10/2024 – 12/2024',
    points: [
      'Built an Online Payment Fraud Detection system using Python and scikit-learn, achieving ~94% accuracy.',
      'Performed data preprocessing and feature engineering on transaction datasets to improve model performance.',
      'Evaluated classification models to optimize fraud detection and minimize false positives.',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: 'National Small Industries Corporation (NSIC)',
    period: '01/2025 – 02/2025',
    points: [
      'Developed responsive web pages using HTML, CSS, and JavaScript.',
      'Implemented front-end and back-end functionalities for web applications.',
      'Tested and debugged applications to improve performance and user experience.',
    ],
  },
]

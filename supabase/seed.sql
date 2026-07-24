-- ========================================
-- SEED DATA: Joshwa B Portfolio
-- Run this AFTER schema.sql against the same Supabase project.
-- Update the `live_url` / `github_url` placeholders below with the
-- real links to each project's repo/deployment once available.
-- ========================================

-- ========================================
-- PROJECTS
-- ========================================

INSERT INTO public.projects (title, description, live_url, github_url, technologies, key_features)
VALUES
(
  'Employee Management System',
  'A full-stack Employee Management System built with Spring Boot, React, and MySQL, featuring JWT authentication and role-based access control. REST APIs follow a Controller-Service-Repository architecture and the app is containerized for production-ready delivery.',
  NULL,
  'https://github.com/JoshwaBaskar',
  ARRAY['Spring Boot', 'React', 'MySQL', 'JWT', 'Docker', 'Nginx', 'Swagger'],
  ARRAY[
    'JWT authentication with role-based access control',
    'REST APIs following Controller-Service-Repository architecture',
    'Swagger API documentation',
    'Containerized deployment with Docker and Nginx'
  ]
),
(
  'HireSense AI — Resume Screening Application',
  'A full-stack AI-powered resume screening application built with TypeScript, React, and Node.js, integrating the Google Gemini API for intelligent candidate evaluation, resume parsing, scoring, and ranking against job descriptions.',
  NULL,
  'https://github.com/JoshwaBaskar',
  ARRAY['TypeScript', 'React', 'Node.js', 'Google Gemini API', 'REST API'],
  ARRAY[
    'Resume parsing, scoring, and ranking against job descriptions',
    'Google Gemini API integration for intelligent evaluation',
    'Responsive UI for real-time resume analysis',
    'Deployed on Render for recruiters to use live'
  ]
),
(
  'Online Payment Fraud Detection',
  'A machine learning system built during a Machine Learning internship at Intrainz that detects fraudulent online payment transactions using Python and scikit-learn, achieving approximately 94% accuracy through careful data preprocessing and feature engineering.',
  NULL,
  'https://github.com/JoshwaBaskar',
  ARRAY['Python', 'scikit-learn', 'Data Preprocessing', 'Feature Engineering'],
  ARRAY[
    '~94% classification accuracy on transaction data',
    'Data preprocessing and feature engineering on transaction datasets',
    'Evaluated multiple classification models to minimize false positives',
    'Built as part of a Machine Learning internship at Intrainz'
  ]
);

-- ========================================
-- CERTIFICATES
-- ========================================

INSERT INTO public.certificates (title, image_url)
VALUES
('Foundations of Prompt Engineering — AWS Training & Certification', NULL),
('Introduction to Deep Learning — Infosys Springboard', NULL);

-- ========================================
-- TECH STACK
-- ========================================

INSERT INTO public.tech_stack (name, logo_url)
VALUES
('Python', NULL),
('Java', NULL),
('C', NULL),
('JavaScript', NULL),
('React', NULL),
('HTML5', NULL),
('CSS3', NULL),
('Spring Boot', NULL),
('Flask', NULL),
('REST API', NULL),
('MySQL', NULL),
('Docker', NULL),
('Nginx', NULL),
('Git', NULL),
('Swagger', NULL),
('scikit-learn', NULL),
('JWT', NULL);


export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  graduationDate: string;
  location: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string; // Comma separated items
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string;
  link: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface Language {
  id: string;
  language: string;
  proficiency: string;
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  website: string;
  location: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: SkillGroup[];
  projects: Project[];
  certifications: Certification[];
  languages: Language[];
}

export const INITIAL_RESUME_STATE: ResumeData = {
  fullName: 'Alex Chen',
  email: 'alex.chen@example.com',
  phone: '+1 (415) 555-0123',
  linkedin: 'linkedin.com/in/alexchen-dev',
  website: 'alexchen.dev',
  location: 'San Francisco, CA',
  summary: 'Creative Senior Frontend Engineer with 6+ years of experience building responsive, user-centric web applications. Expert in React ecosystem, performance optimization, and UI/UX design. Passionate about mentoring junior developers and streamlining development workflows to deliver high-quality software solutions.',
  experience: [
    {
      id: '1',
      company: 'InnovateTech Solutions',
      position: 'Senior Frontend Engineer',
      startDate: 'Mar 2022',
      endDate: 'Present',
      current: true,
      description: '• Spearheaded the migration of a legacy monolith to a Next.js micro-frontend architecture, reducing page load times by 40%.\n• Mentored a team of 4 junior developers, conducting code reviews and implementing best practices for TypeScript and state management.\n• Collaborated with UX designers to implement a new design system, ensuring consistency across 5+ products.'
    },
    {
      id: '2',
      company: 'Creative Web Agency',
      position: 'Frontend Developer',
      startDate: 'Jun 2019',
      endDate: 'Feb 2022',
      current: false,
      description: '• Developed responsive client websites using React and Tailwind CSS, ensuring 100% mobile compatibility.\n• Integrated third-party APIs (Stripe, Contentful) to enhance e-commerce functionality and content management.\n• Optimized CI/CD pipelines using GitHub Actions, reducing deployment time by 50%.'
    }
  ],
  education: [
    {
      id: '1',
      school: 'University of California, Berkeley',
      degree: 'B.S.',
      field: 'Computer Science',
      graduationDate: 'May 2019',
      location: 'Berkeley, CA'
    }
  ],
  skills: [
    { id: '1', category: 'Frontend', items: 'React, Next.js, TypeScript, Tailwind CSS, Redux, HTML5/CSS3' },
    { id: '2', category: 'Backend', items: 'Node.js, Express, PostgreSQL, GraphQL, REST APIs' },
    { id: '3', category: 'DevOps & Tools', items: 'Docker, AWS (S3, CloudFront), Git, Jest, Cypress, Webpack' },
    { id: '4', category: 'Design', items: 'Figma, Adobe XD, Responsive Design, Accessibility (WCAG)' }
  ],
  projects: [
    {
      id: '1',
      name: 'E-commerce Analytics Dashboard',
      description: '• Built a real-time analytics dashboard for e-commerce merchants to track sales and inventory.\n• Implemented complex data visualizations using D3.js and Recharts.\n• Optimized large dataset rendering using virtualization techniques.',
      technologies: 'React, D3.js, Firebase',
      link: 'analytics-demo.com'
    },
    {
      id: '2',
      name: 'TaskMaster Pro',
      description: '• Developed a collaborative project management tool with real-time updates using WebSockets.\n• Implemented drag-and-drop interfaces and offline capabilities using PWA standards.',
      technologies: 'Vue.js, Socket.io, Node.js',
      link: 'taskmaster.io'
    }
  ],
  certifications: [
    {
      id: '1',
      name: 'Meta Frontend Developer Professional Certificate',
      issuer: 'Coursera',
      date: '2023'
    },
    {
      id: '2',
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: '2021'
    }
  ],
  languages: [
    { id: '1', language: 'English', proficiency: 'Native' },
    { id: '2', language: 'Mandarin', proficiency: 'Fluent' },
    { id: '3', language: 'Spanish', proficiency: 'Intermediate' }
  ]
};

export type TemplateType = 'classic' | 'modern' | 'minimalist' | 'professional' | 'creative';

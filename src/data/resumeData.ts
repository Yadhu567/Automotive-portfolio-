export type SectionId = 'intro' | 'experience' | 'projects' | 'skills' | 'contact';

export type ProjectCategory =
  | 'All'
  | 'Android Infotainment'
  | 'Testing & Automation'
  | 'Web & Backend';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  classification: 'Key Project' | 'Work Highlight';
  context: string;
  period: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  technologies: string[];
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface SectionNavMeta {
  id: SectionId;
  index: string;
  label: string;
  shortLabel: string;
  sculptureTitle: string;
  sculptureSubtitle: string;
}

export const RESUME_PDF_URL = '/assets/aistudio/Yadhu_Krishnan_Resume_e67c5854.pdf';
export const RESUME_DOWNLOAD_FILENAME = 'Yadhu_Krishnan_P_K_Resume.pdf';

export const SECTIONS: SectionNavMeta[] = [
  {
    id: 'intro',
    index: '01',
    label: 'Intro',
    shortLabel: 'Intro',
    sculptureTitle: 'Automotive Concept Speedform',
    sculptureSubtitle: 'Automotive Infotainment Engineering',
  },
  {
    id: 'experience',
    index: '02',
    label: 'About & Experience',
    shortLabel: 'Experience',
    sculptureTitle: 'Digital Cockpit & Steering Assembly',
    sculptureSubtitle: 'Quest Global · ICFOSS · B.Tech CS',
  },
  {
    id: 'projects',
    index: '03',
    label: 'Projects',
    shortLabel: 'Projects',
    sculptureTitle: 'Infotainment HMI & QA Test Bench',
    sculptureSubtitle: 'Android MVVM · Robot Framework · Web APIs',
  },
  {
    id: 'skills',
    index: '04',
    label: 'Skills',
    shortLabel: 'Skills',
    sculptureTitle: 'Alloy Wheel & Rotor Assembly',
    sculptureSubtitle: 'Six Technical Domains',
  },
  {
    id: 'contact',
    index: '05',
    label: 'Contact',
    shortLabel: 'Contact',
    sculptureTitle: 'Showroom Contact Folio',
    sculptureSubtitle: 'Kannur, Kerala · Direct Channels',
  },
];

export const RESUME_DATA = {
  name: 'Yadhu Krishnan P K',
  role: 'Software Engineer',
  specialty: 'Android Infotainment and Test Automation',
  location: 'Kannur, Kerala',
  email: 'yadhukrishnanpk22@gmail.com',
  phone: '+91 7994287975',
  phoneHref: 'tel:+917994287975',
  linkedinLabel: 'linkedin.com/in/yadhukrishnan',
  linkedinUrl: 'https://linkedin.com/in/yadhukrishnan',
  summary:
    'Software Engineer with 1.5+ years in automotive infotainment, building Android (Kotlin, MVVM) Infotainment software and automating testing with Python and Robot Framework. Experienced across UI design, feature implementation, bug fixing, and Quality Assurance.',
  focusAreas: [
    {
      title: 'Android Infotainment',
      detail: 'Kotlin, Android SDK, MVVM architecture, custom XML layouts & localization',
    },
    {
      title: 'Test Automation & QA',
      detail: 'Python scripting, Robot Framework, end-to-end testing & GitLab defect tracking',
    },
  ],
  experience: [
    {
      id: 'quest-global',
      role: 'Software Engineer',
      company: 'Quest Global Engineering Services PVT LTD',
      period: 'March 2025 - Present',
      highlights: [
        'Implemented major features of an Android-based infotainment application in Kotlin using MVVM, and resolved critical and minor bugs to improve stability and functionality.',
        'Built Python and Robot Framework scripts to automate test scenarios across multiple modules, improving test execution efficiency and reducing manual effort.',
        'Tested application features end to end and logged defects in GitLab, enabling faster triage and fixes and improving overall app stability.',
        'Designed infotainment screen interfaces in Adobe Photoshop and authored design guidelines to keep UI consistent across screens.',
        'Developed Excel macros to automate text management in multilanguage specification documents, improving accuracy and reducing manual editing.',
      ],
    },
    {
      id: 'icfoss',
      role: 'Application Developer Intern',
      company: 'ICFOSS',
      period: 'September 2024 - November 2024',
      highlights: [
        'Worked on backend API development for a plagiarism-checker application using Django REST Framework.',
        'Refined responsive React UI components and frontend features.',
        'Enhanced APIs and frontend modules in a Research Conference Management System to improve data reliability and UI consistency.',
        'Tested and debugged APIs with Postman to ensure smooth frontend-backend integration.',
        'Used Git and GitLab for version control and supported deployments using Docker, Nginx, and Linux.',
      ],
    },
  ] as ExperienceItem[],
  projects: [
    {
      id: 'dynamic-tool-infotainment',
      title: 'Dynamic Tool Application (Android Infotainment)',
      classification: 'Key Project',
      context: 'Key Project',
      period: 'April 2025',
      category: 'Android Infotainment',
      summary:
        'Co-developed an Android infotainment application built with Kotlin, Android SDK, and MVVM architecture, featuring custom display-optimized XML layouts, scalable localization, persistent Shared Preferences, and Photoshop UI guidelines.',
      technologies: [
        'Kotlin',
        'Android SDK',
        'MVVM',
        'XML',
        'Shared Preferences',
        'GitLab',
        'Adobe Photoshop',
      ],
      highlights: [
        'Co-developed an Android infotainment app using MVVM, giving clear separation of concerns, better testability, and a maintainable codebase.',
        'Built custom XML layouts optimized for the infotainment display resolution, delivering a responsive UI.',
        'Implemented localization through dedicated string resource files, enabling consistent, scalable text management across modules.',
        'Used Shared Preferences to persist user preferences so settings carry across infotainment screens.',
        'Designed the screen UI in Adobe Photoshop, aligned to display resolution and design guidelines.',
      ],
    },
    {
      id: 'infotainment-test-automation',
      title: 'Infotainment Test Automation & Specification Tooling',
      classification: 'Work Highlight',
      context: 'Quest Global Engineering Services PVT LTD',
      period: 'March 2025 - Present',
      category: 'Testing & Automation',
      summary:
        'End-to-end automated testing suite built with Python and Robot Framework across multiple automotive infotainment modules, paired with GitLab defect triage and Excel macro automation for multilanguage specification documents.',
      technologies: [
        'Python',
        'Robot Framework',
        'GitLab',
        'Manual & Functional Testing',
        'Excel Macros',
        'Adobe Photoshop',
      ],
      highlights: [
        'Built Python and Robot Framework scripts to automate test scenarios across multiple modules, improving test execution efficiency and reducing manual effort.',
        'Tested application features end to end and logged defects in GitLab, enabling faster triage and fixes and improving overall app stability.',
        'Designed infotainment screen interfaces in Adobe Photoshop and authored design guidelines to keep UI consistent across screens.',
        'Developed Excel macros to automate text management in multilanguage specification documents, improving accuracy and reducing manual editing.',
      ],
    },
    {
      id: 'plagiarism-checker-backend',
      title: 'Plagiarism-Checker Web Application',
      classification: 'Work Highlight',
      context: 'ICFOSS',
      period: 'September 2024 - November 2024',
      category: 'Web & Backend',
      summary:
        'Backend API work in Django REST Framework paired with responsive React UI refinements and Postman API verification for smooth frontend-backend integration.',
      technologies: ['Django REST Framework', 'React', 'REST APIs', 'Postman', 'GitLab'],
      highlights: [
        'Worked on backend API endpoints for a plagiarism-checker application using Django REST Framework.',
        'Refined responsive React UI components for cleaner usability across screen sizes.',
        'Tested and debugged APIs with Postman to ensure smooth frontend-backend integration.',
      ],
    },
    {
      id: 'research-conference-system',
      title: 'Research Conference Management System',
      classification: 'Work Highlight',
      context: 'ICFOSS',
      period: 'September 2024 - November 2024',
      category: 'Web & Backend',
      summary:
        'API and frontend refinements for a Research Conference Management System, improving data reliability and supporting containerized Linux deployments.',
      technologies: [
        'Django REST Framework',
        'React',
        'REST APIs',
        'Postman',
        'Docker',
        'Nginx',
        'Linux',
        'Git',
      ],
      highlights: [
        'Refined APIs and frontend features in a Research Conference Management System to strengthen data reliability and UI consistency.',
        'Tested and debugged APIs with Postman to ensure smooth frontend-backend integration.',
        'Used Git and GitLab for version control and supported deployments using Docker, Nginx, and Linux.',
      ],
    },
  ] as ProjectItem[],
  skills: [
    {
      id: 'languages',
      category: 'Languages',
      items: ['Kotlin', 'Java', 'Python', 'SQL'],
    },
    {
      id: 'android-infotainment',
      category: 'Android and Infotainment',
      items: [
        'Android SDK',
        'MVVM architecture',
        'XML layouts',
        'Shared Preferences',
        'localization',
        'Android Studio',
      ],
    },
    {
      id: 'testing-automation',
      category: 'Testing and Automation',
      items: [
        'Robot Framework',
        'Python scripting',
        'manual and functional testing',
        'defect reporting (GitLab, Jira)',
      ],
    },
    {
      id: 'web-backend',
      category: 'Web and Backend',
      items: ['Django REST Framework', 'React', 'REST APIs', 'Postman'],
    },
    {
      id: 'tools-devops',
      category: 'Tools and DevOps',
      items: ['Git', 'GitLab', 'GitHub', 'Docker', 'Nginx', 'Linux', 'VS Code'],
    },
    {
      id: 'design',
      category: 'Design',
      items: ['Adobe Photoshop (UI mockups and design guidelines)'],
    },
  ] as SkillGroup[],
  achievements: [
    'Received an organizational award for exemplary project delivery and workflow efficiency improvements.',
    "Proposed and built a process improvement solution that was approved organization-wide and integrated into the team's workflow.",
  ],
  education: {
    degree: 'Bachelor of Technology, Computer Science',
    institution: 'College of Engineering Thalassery, Kannur',
    period: 'December 2020 - June 2024',
  } as EducationItem,
};

import portraitImage from '../assets/shilpa-thomas.jpeg';

/**
 * Central Portfolio Content Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to update Shilpa M. Thomas's bio, publications, projects,
 * teaching history, capability areas, and contact links without touching UI code.
 *
 * Guidelines:
 * - Leave optional `url` fields empty (`""`) until you have a verified link.
 * - Replace the placeholder project cards (`isPlaceholder: true`) with your
 *   real academic, cybersecurity, or software engineering projects.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface HighlightMetric {
  label: string;
  value: string;
  detail: string;
}

export interface WorkItem {
  id: string;
  category: 'Published Research' | 'Selected Project' | 'Project Template';
  yearOrVenue: string;
  title: string;
  subtitle: string;
  problem: string;
  approach: string;
  contribution: string;
  outcome: string;
  tags: string[];
  /** Leave empty if no public URL is ready yet */
  link?: {
    label: string;
    url: string;
  };
  /** Set to false once you replace a template card with real project content */
  isPlaceholder?: boolean;
  /** Optional preview image path placed in /public/images/ */
  image?: {
    src: string;
    alt: string;
  };
}

export interface CapabilityGroup {
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  period: string;
  duration: string;
  type: 'Academic' | 'Industry';
  notes?: string;
}

export interface EducationEntry {
  degree: string;
  field: string;
  focus: string;
}

export interface ExternalProfileLink {
  label: string;
  url: string;
  hint: string;
}

export interface FacultyProfile {
  name: string;
  monogram: string;
  designation: string;
  department: string;
  specialization: string;
  location: string;
  email: string;
  portrait: {
    src: string;
    alt: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    positioning: string;
    primaryCta: string;
    secondaryCta: string;
  };
  highlights: HighlightMetric[];
  about: {
    lead: string;
    paragraphs: string[];
    mentorshipPillars: {
      title: string;
      description: string;
    }[];
    currentlyExploring: string[];
  };
  workIntro: string;
  workItems: WorkItem[];
  capabilitiesIntro: string;
  capabilities: CapabilityGroup[];
  serviceSummary: {
    teachingTotal: string;
    industryTotal: string;
    appointmentNote: string;
  };
  experience: ExperienceEntry[];
  education: EducationEntry[];
  contact: {
    heading: string;
    intro: string;
    audiences: {
      title: string;
      description: string;
    }[];
    profileLinks: ExternalProfileLink[];
    cvDownloadUrl?: string;
  };
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Research & Work', href: '#work' },
  { label: 'Capabilities', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const FACULTY_PROFILE: FacultyProfile = {
  name: 'Shilpa M. Thomas',
  monogram: 'SMT',
  designation: 'Assistant Professor',
  department: 'Department of Information Technology',
  specialization: 'Network Engineering · Cybersecurity & Cryptography · Software Engineering',
  location: 'Thiruvananthapuram, Kerala, India',
  email: 'shilpathomas13@gmail.com',
  portrait: {
    src: portraitImage,
    alt: 'Portrait of Shilpa M. Thomas, Assistant Professor in the Department of Information Technology',
  },
  hero: {
    eyebrow: 'Assistant Professor · Department of Information Technology',
    headline: 'Bridging secure systems, software craft, and student mentorship.',
    positioning:
      'An educator with over 7 years of engineering college teaching and prior software engineering experience—dedicated to connecting with students and supporting their academic growth inside and outside the classroom.',
    primaryCta: 'Connect via Email',
    secondaryCta: 'Explore Research & Work',
  },
  highlights: [
    {
      label: 'Academic Teaching',
      value: '7.5+ Years',
      detail: 'Assistant Professor across Kerala government engineering institutions (Feb 2014 – Aug 2026)',
    },
    {
      label: 'Industry Background',
      value: '2.75 Years',
      detail: 'Software Engineer at Accenture Services Pvt Ltd (Aug 2008 – May 2011)',
    },
    {
      label: 'Specialization',
      value: 'M.Tech (IT)',
      detail: 'Network Engineering, Cybersecurity & Cryptography, Software Engineering',
    },
  ],
  about: {
    lead: 'Teaching engineering is both a technical discipline and a human commitment.',
    paragraphs: [
      'Across more than seven years as an Assistant Professor in Information Technology, my focus has remained steady: making foundational concepts in networks, security, and software engineering clear, rigorous, and approachable for every student.',
      'Before entering academia in 2014, I spent nearly three years as a Software Engineer at Accenture Services Pvt Ltd. That industry grounding informs how I mentor students—connecting theoretical coursework to real-world engineering judgement, structured problem solving, and collaborative practice.',
      'Outside scheduled lectures, I welcome conversations with students navigating coursework, project ideas, and academic direction, as well as fellow educators and researchers exploring shared interests.',
    ],
    mentorshipPillars: [
      {
        title: 'Inside the Classroom',
        description:
          'Structured explanations that connect core Information Technology and Network Engineering principles to practical systems thinking.',
      },
      {
        title: 'Outside the Classroom',
        description:
          'Accessible academic guidance—supporting students with project direction, technical clarity, and sustained growth throughout their degree.',
      },
      {
        title: 'Industry-Informed Lens',
        description:
          'Drawing from software engineering delivery experience to help students transition thoughtfully from theory to engineering practice.',
      },
    ],
    currentlyExploring: [
      'Applied cybersecurity & cryptographic foundations for undergraduate engineering curricula',
      'Reliable biometric and image-quality evaluation under realistic environmental conditions',
      'Collaborative academic mentorship & student-centered software engineering practices',
    ],
  },
  workIntro:
    'Published academic research alongside structured project templates ready to be populated with course labs, guided student work, or technical repositories.',
  workItems: [
    {
      id: 'ijert-face-recognition-2015',
      category: 'Published Research',
      yearOrVenue: 'IJERT · Vol. 4, Issue 01 · 2015',
      title: 'Inter-Image Quality Measure Assessments for Face Recognition under Realistic Conditions',
      subtitle: 'International Journal of Engineering Research & Technology (IJERT)',
      problem:
        'Automated face recognition systems often degrade when deployed outside controlled lab conditions due to variations in image quality, lighting, blur, and capture noise.',
      approach:
        'Evaluated inter-image quality measures as an analytical basis for understanding how capture quality disparities affect recognition reliability under realistic conditions.',
      contribution:
        'Authored the research study examining quality assessment behavior across realistic image pairs and documented comparative findings for peer-reviewed publication.',
      outcome:
        'Published in the International Journal of Engineering Research & Technology (IJERT), Volume 4, Issue 01 (2015).',
      tags: ['Image Quality Assessment', 'Face Recognition', 'Biometrics', 'Research Paper'],
      isPlaceholder: false,
      // To attach a direct paper or PDF link, add:
      // link: { label: 'Read Publication', url: 'https://...' }
    },
    {
      id: 'placeholder-cybersecurity-project',
      category: 'Project Template',
      yearOrVenue: 'Editable Slot 01 · Replace with Your Project',
      title: 'Cybersecurity & Cryptography Initiative',
      subtitle: 'Template card — replace with your real project title, stack, and public link',
      problem:
        'Describe the specific security, protocol, or pedagogical challenge this project or lab module addressed.',
      approach:
        'Outline the cryptographic methods, network security tools, or architectural choices you used (e.g., Python, OpenSSL, Wireshark, protocol simulation).',
      contribution:
        'State what you personally designed, implemented, or supervised—distinguishing your individual work from student or team contributions.',
      outcome:
        'Summarize the qualitative outcome, demonstration link, or repository once you add your real project details in src/data/profile.ts.',
      tags: ['Cybersecurity', 'Cryptography', 'Placeholder Template'],
      isPlaceholder: true,
    },
    {
      id: 'placeholder-software-eng-project',
      category: 'Project Template',
      yearOrVenue: 'Editable Slot 02 · Replace with Your Project',
      title: 'Software Engineering / Network Systems Work',
      subtitle: 'Template card — replace with your real project title, stack, and public link',
      problem:
        'Explain the engineering or academic workflow problem that motivated the system or curriculum tool.',
      approach:
        'List the exact stack, testing approach, and design decisions behind the build.',
      contribution:
        'Clarify your exact role—architecture, core implementation, code review, or academic supervision.',
      outcome:
        'Add the verified outcome, deployment link, or documentation URL in src/data/profile.ts.',
      tags: ['Software Engineering', 'Network Engineering', 'Placeholder Template'],
      isPlaceholder: true,
    },
  ],
  capabilitiesIntro:
    'Core academic and technical domains shaped by postgraduate specialization in Network Engineering, seven-plus years of faculty service, and industry software engineering.',
  capabilities: [
    {
      index: '01',
      title: 'Cybersecurity & Cryptography',
      summary:
        'Foundational security principles, cryptographic mechanisms, and threat-aware systems thinking.',
      items: [
        'Symmetric & Asymmetric Cryptography',
        'Network Security Protocols',
        'Authentication & Access Models',
        'Security Analysis & Risk Awareness',
      ],
    },
    {
      index: '02',
      title: 'Network Engineering',
      summary:
        'Postgraduate specialization focused on protocol behavior, layered architectures, and resilient communication.',
      items: [
        'Computer Networks & Architecture',
        'Routing & Switching Concepts',
        'Protocol Design & Evaluation',
        'Biometric & Signal Quality Assessment',
      ],
    },
    {
      index: '03',
      title: 'Software Engineering',
      summary:
        'Grounded in nearly three years of enterprise delivery at Accenture Services Pvt Ltd and undergraduate instruction.',
      items: [
        'Software Development Lifecycle',
        'Modular System Design',
        'Code Quality & Maintainability',
        'Collaborative Engineering Workflows',
      ],
    },
    {
      index: '04',
      title: 'Academic Mentorship & Teaching',
      summary:
        'Dedicated student support across lectures, laboratories, and independent academic guidance.',
      items: [
        'Undergraduate IT Instruction',
        'Student Project Guidance',
        'Curriculum Clarity & Doubt Resolution',
        'Academic & Career Mentoring',
      ],
    },
  ],
  serviceSummary: {
    teachingTotal: 'Approx. 7 Years 6 Months (Feb 2014 – Aug 2026)',
    industryTotal: 'Approx. 2 Years 9 Months (Aug 2008 – May 2011)',
    appointmentNote:
      'First appointed to Assistant Professor post on February 07, 2014; recent institutional appointment effective August 31, 2026.',
  },
  experience: [
    {
      role: 'Assistant Professor',
      organization: 'Rajiv Gandhi Institute of Technology, Pampady',
      period: 'Feb 2023 – Aug 2026',
      duration: '~3 Yrs 6 Mos',
      type: 'Academic',
    },
    {
      role: 'Assistant Professor',
      organization: 'Govt. Engineering College, Sreekrishnapuram',
      period: 'Feb 2014 – Jun 2014 · Oct 2016 – Feb 2023',
      duration: '~1 Yr 8 Mos active (+ 5 yrs LWA)',
      type: 'Academic',
    },
    {
      role: 'Assistant Professor',
      organization: 'College of Engineering, Thiruvananthapuram',
      period: 'Jun 2014 – Oct 2016',
      duration: '~2 Yrs 5 Mos',
      type: 'Academic',
    },
    {
      role: 'Software Engineer',
      organization: 'Accenture Services Pvt Ltd',
      period: 'Aug 2008 – May 2011',
      duration: '~2 Yrs 9 Mos',
      type: 'Industry',
      notes: 'Enterprise software engineering prior to entering full-time academic teaching.',
    },
  ],
  education: [
    {
      degree: 'M.Tech in Network Engineering (IT)',
      field: 'Postgraduate Engineering Degree',
      focus: 'Specialized study in network architectures, communication systems, and information security.',
    },
    {
      degree: 'B.Tech in Information Technology',
      field: 'Undergraduate Engineering Degree',
      focus: 'Core foundations in computing, software systems, algorithms, and network fundamentals.',
    },
  ],
  contact: {
    heading: 'Open to student conversations, academic collaboration, and institutional engagement.',
    intro:
      'Whether you are a student seeking guidance on coursework or projects, a faculty peer, or an academic institution, the best way to reach me is directly by email.',
    audiences: [
      {
        title: 'Students',
        description:
          'Course questions, project topic discussions, cybersecurity/software engineering guidance, and academic mentoring.',
      },
      {
        title: 'Research Collaborators',
        description:
          'Joint papers, network engineering and security explorations, or image quality & pattern analysis discussions.',
      },
      {
        title: 'Academic Institutions',
        description:
          'Faculty correspondence, workshops, technical reviews, and curriculum or department collaborations.',
      },
    ],
    // Add verified URLs here when available (e.g. Google Scholar, ORCID, LinkedIn, GitHub).
    // Empty urls are hidden gracefully so there are never broken links.
    profileLinks: [
      { label: 'Google Scholar', url: '', hint: 'Add URL in src/data/profile.ts' },
      { label: 'ORCID', url: '', hint: 'Add URL in src/data/profile.ts' },
      { label: 'LinkedIn', url: '', hint: 'Add URL in src/data/profile.ts' },
      { label: 'GitHub', url: '', hint: 'Add URL in src/data/profile.ts' },
    ],
    cvDownloadUrl: '',
  },
};

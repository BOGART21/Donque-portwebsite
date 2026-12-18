export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status?: string;
  highlight?: string;
}

export interface AchievementSemester {
  term: string;
  academicYear: string;
}

export interface TrainingItem {
  id: string;
  title: string;
  organizer: string;
  mode: string;
  date: string;
  description: string;
  category: 'Tech & Robotics' | 'Cybersecurity & Networking' | 'Leadership & Business';
  badge?: string;
}

export interface SkillGroup {
  id: 'technical' | 'personal';
  label: string;
  subtitle: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export const profileData = {
  fullName: 'Johnlloyd P. Donque',
  shortName: 'Johnlloyd Donque',
  monogram: 'JD.',
  role: 'BS Information Technology (4th Year)',
  tagline: 'Aspiring IT Professional, Web Developer & Consistent Dean’s Lister',
  summary:
    'A dedicated fourth-year Bachelor of Science in Information Technology student at Northern Bukidnon State College. Grounded in computer troubleshooting, networking fundamentals, web development, robotics, and cybersecurity awareness—driven by continuous learning and collaborative problem-solving.',
  age: 21,
  birthDate: 'April 10, 2005',
  gender: 'Male',
  civilStatus: 'Single',
  nationality: 'Filipino',
  religion: 'Catholic',
  address: 'Purok 5, Poblacion, Sumilao, Bukidnon',
  birthPlace: 'Poblacion, Sumilao, Bukidnon',
  phone: '09362442982',
  email: '20231298@nbsc.edu.ph',
  photoUrl: '/profile.png',
};

export const educationList: EducationItem[] = [
  {
    id: 'nbsc',
    degree: 'Bachelor of Science in Information Technology',
    institution: 'Northern Bukidnon State College',
    location: 'Manolo Fortich, Bukidnon',
    period: '2023 – Present',
    status: 'Fourth Year · Active',
    highlight: 'Consistent Dean’s Lister across multiple academic semesters.',
  },
  {
    id: 'snhs',
    degree: 'Secondary Education',
    institution: 'Sumilao National High School',
    location: 'Poblacion, Sumilao, Bukidnon',
    period: '2017 – 2023',
  },
  {
    id: 'ses',
    degree: 'Primary Education',
    institution: 'Sumilao Elementary School',
    location: 'Poblacion, Sumilao, Bukidnon',
    period: '2011 – 2017',
  },
];

export const achievementsData = {
  title: 'Dean’s Lister',
  institution: 'Northern Bukidnon State College',
  semesters: [
    { term: 'First Year — 1st & 2nd Semester', academicYear: 'A.Y. 2023–2024' },
    { term: 'Second Year — 2nd Semester', academicYear: 'A.Y. 2024–2025' },
    { term: 'Third Year — 1st Semester', academicYear: 'A.Y. 2025–2026' },
  ] as AchievementSemester[],
};

export const trainingsList: TrainingItem[] = [
  {
    id: 'budgeting-2026',
    title: 'Business Budgeting for Small Business Owners',
    organizer: 'MindLuster',
    mode: 'Online',
    date: 'December 4, 2026',
    description:
      'Completed a focused one-hour course on financial planning and budgeting fundamentals, earning a Certificate of Achievement.',
    category: 'Leadership & Business',
    badge: 'Certificate of Achievement',
  },
  {
    id: 'cybersecurity-2026',
    title: 'Cybersecurity Essential: Protecting the Digital World',
    organizer: 'Ethel Programming Computer Programming Services',
    mode: 'via Google Meet',
    date: 'September 27, 2026',
    description:
      'Participated in a one-hour online webinar covering core cybersecurity principles, digital hygiene, and threat awareness.',
    category: 'Cybersecurity & Networking',
  },
  {
    id: 'devcon-robotics-2026',
    title: 'CAMPUS DEVCON NBSC: Robotics (Micro:bit & Botbuild)',
    organizer: 'Northern Bukidnon State College',
    mode: 'On-Campus Activity',
    date: 'September 25, 2026',
    description:
      'Hands-on robotics workshop utilizing Micro:bit hardware and bot-building fundamentals.',
    category: 'Tech & Robotics',
    badge: 'Hands-on Robotics',
  },
  {
    id: 'frameflow-2026',
    title: 'FrameFlow: BUKCODENON 2: Tech Arena',
    organizer: 'Northern Bukidnon State College',
    mode: 'Inter-Campus Technology Competition',
    date: 'September 24, 2026',
    description:
      'Attended and engaged in an inter-campus technology competition event bringing together student builders and innovators.',
    category: 'Tech & Robotics',
    badge: 'Tech Competition',
  },
  {
    id: 'leading-change-2026',
    title: 'Leading Through Change: Adapt. Inspire. Transform.',
    organizer: 'MV Consultancy',
    mode: 'via Google Meet',
    date: 'September 22, 2026',
    description:
      'Participated in a one-hour webinar focused on leadership mindset, adaptability, and navigating change effectively.',
    category: 'Leadership & Business',
  },
  {
    id: 'packets-predictions-2026',
    title: 'From Packets to Predictions: Networking and Data Analytics',
    organizer: 'Ethel Programming Computer Programming Services',
    mode: 'via Google Meet',
    date: 'September 14, 2026',
    description:
      'Participated in a one-hour online webinar bridging network traffic concepts and data analytics insights.',
    category: 'Cybersecurity & Networking',
  },
];

export const skillsData: SkillGroup[] = [
  {
    id: 'technical',
    label: 'Technical Skills',
    subtitle: 'Foundational systems, web, networking & productivity tools',
    items: [
      {
        name: 'Web Development (HTML & CSS)',
        detail: 'Structuring semantic pages and crafting clean, responsive layouts.',
      },
      {
        name: 'Computer Troubleshooting & Software Installation',
        detail: 'Diagnosing basic hardware/OS issues and configuring software environments.',
      },
      {
        name: 'Networking Concepts',
        detail: 'Foundational understanding of packets, connectivity, and network flow.',
      },
      {
        name: 'Programming Fundamentals',
        detail: 'Applying core logic, problem decomposition, and structured coding.',
      },
      {
        name: 'Cybersecurity Awareness & Safe Practices',
        detail: 'Practicing secure digital habits and recognizing common online threats.',
      },
      {
        name: 'Microsoft Office & Google Workspace',
        detail: 'Proficient in Word, Excel, PowerPoint, Google Workspace, and Google Meet.',
      },
    ],
  },
  {
    id: 'personal',
    label: 'Personal Skills',
    subtitle: 'Work ethic, collaboration & continuous growth',
    items: [
      {
        name: 'Teamwork & Collaboration',
        detail: 'Working constructively with peers across academic and technical activities.',
      },
      {
        name: 'Communication',
        detail: 'Expressing ideas clearly and listening actively in team settings.',
      },
      {
        name: 'Problem-Solving',
        detail: 'Approaching technical and everyday challenges methodically.',
      },
      {
        name: 'Time Management',
        detail: 'Balancing coursework, seminars, and academic excellence consistently.',
      },
      {
        name: 'Adaptability & Willingness to Learn',
        detail: 'Eager to pick up new technologies, tools, and evolving best practices.',
      },
    ],
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  department?: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ActivityItem {
  title: string;
  organization: string;
  note: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

/**
 * Centralized editable academic profile.
 * Empty strings / empty arrays automatically hide in the UI until populated.
 */
export const PROFILE = {
  name: 'Nabila Farida Rahman',
  shortMark: 'NFR',
  studentId: '2411126010',
  role: 'Architecture Student',
  institution: 'North South University',
  department: 'Department of Architecture',
  studioTag: 'Design Studio 317',
  location: 'Dhaka, Bangladesh',
  tagline: 'Academic architecture portfolio examining form, site memory, natural airflow, and spatial sequence.',
  shortBio:
    'Third-year Bachelor of Architecture candidate at North South University, Bangladesh. Having completed seven semesters (~88 credits) including Design Complex Studio, her work explores contextual form, environmental response, and tactile model-making.',
  fullBio: [
    'Nabila Farida Rahman is a third-year student in the Department of Architecture at North South University, Dhaka. Across seven completed semesters and approximately 88 credits, her academic work has focused on translating site history, climatic orientation, and structural clarity into quiet, legible architecture.',
    'Her recent Design Studio 317 portfolio investigates two contrasting briefs: an Aarong-inspired commercial Flagship Store organized as ramped display volumes around a planted central atrium, and a Community Club & Event Center on a former nursery site in Purbachal oriented toward natural breezes and an eastern waterbody.',
    'Alongside studio coursework, she has completed Coursera courses in design and renewable energy, building a foundation toward sustainable, daylight-led high-rise and civic architecture.',
  ],
  metrics: [
    { value: '3rd', label: 'Year B.Arch' },
    { value: '07', label: 'Semesters Done' },
    { value: '~88', label: 'Credits Completed' },
    { value: '317', label: 'Latest Studio' },
  ],
  nav: [
    { label: 'Works', href: '/projects' },
    { label: 'CV / About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  education: [
    {
      degree: 'Bachelor of Architecture (B.Arch)',
      institution: 'North South University (NSU)',
      department: 'Department of Architecture',
      location: 'Dhaka, Bangladesh',
      period: 'Ongoing · 3rd Year',
      highlights: [
        '7 semesters completed (~88 credits)',
        'Completed: Design Complex Studio (Design Studio 317)',
        'Upcoming: High-Rise Studio',
      ],
    },
    {
      degree: 'Secondary & Higher Secondary (Science)',
      institution: 'YWCA Higher Secondary Girls’ School & College',
      location: 'Dhaka, Bangladesh',
      period: 'Science Background',
      highlights: ['Focused coursework in mathematics, physics, and drawing'],
    },
  ] satisfies EducationItem[],
  coursework: [
    {
      title: 'Design & Renewable Energy Courses',
      organization: 'Coursera',
      note: 'Independent coursework strengthening passive strategy, sustainability, and design foundations.',
    },
  ] satisfies ActivityItem[],
  activities: [
    {
      title: 'Cadet Member',
      organization: 'BNCC (Bangladesh National Cadet Corps)',
      note: 'Discipline, leadership, and team coordination during school/college.',
    },
    {
      title: 'Drawing & Sketching Competitions',
      organization: 'Extracurricular Participation',
      note: 'Consistent participation in drawing competitions alongside architectural freehand sketching.',
    },
    {
      title: 'Singing Competitions',
      organization: 'Extracurricular Participation',
      note: 'Active participant across school and cultural singing competitions.',
    },
  ] satisfies ActivityItem[],
  /** Add software names when ready (e.g., ['AutoCAD', 'SketchUp', 'Rhino', 'Lumion', 'Photoshop']). */
  software: [] as string[],
  /** Add portfolio PDF path inside /public when ready (e.g., '/nabila-portfolio.pdf'). */
  portfolioPdfUrl: '' as string,
  contact: {
    email: '' as string,
    phone: '' as string,
    formEndpoint: '' as string,
    availability: 'Open to architectural internships, academic collaborations, and studio inquiries.',
  },
  /** Add URLs as ready; empty arrays hide automatically. */
  socials: [] as SocialLink[],
} as const;

export const CATEGORIES = ['All', 'Commercial', 'Cultural', 'Upcoming'] as const;
export type ProjectCategory = (typeof CATEGORIES)[number];

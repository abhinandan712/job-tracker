import { create } from 'zustand';

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
  };
  summary: string;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: string;
  links: {
    github: string;
    linkedin: string;
  };
}

export type TemplateType = 'classic' | 'modern' | 'minimal';

interface ResumeStore {
  resume: ResumeData;
  template: TemplateType;
  updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) => void;
  updateSummary: (summary: string) => void;
  addEducation: (edu: Education) => void;
  removeEducation: (id: string) => void;
  addExperience: (exp: Experience) => void;
  removeExperience: (id: string) => void;
  addProject: (proj: Project) => void;
  removeProject: (id: string) => void;
  updateSkills: (skills: string) => void;
  updateLinks: (links: Partial<ResumeData['links']>) => void;
  loadSampleData: () => void;
  setTemplate: (template: TemplateType) => void;
}

const loadFromStorage = (): ResumeData => {
  const stored = localStorage.getItem('resumeBuilderData');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return {
        personalInfo: { name: '', email: '', phone: '', location: '' },
        summary: '',
        education: [],
        experience: [],
        projects: [],
        skills: '',
        links: { github: '', linkedin: '' },
      };
    }
  }
  return {
    personalInfo: { name: '', email: '', phone: '', location: '' },
    summary: '',
    education: [],
    experience: [],
    projects: [],
    skills: '',
    links: { github: '', linkedin: '' },
  };
};

const loadTemplate = (): TemplateType => {
  const stored = localStorage.getItem('resumeTemplate');
  return (stored as TemplateType) || 'classic';
};

const saveToStorage = (resume: ResumeData) => {
  localStorage.setItem('resumeBuilderData', JSON.stringify(resume));
};

const saveTemplate = (template: TemplateType) => {
  localStorage.setItem('resumeTemplate', template);
};

export const useResumeStore = create<ResumeStore>((set) => ({
  resume: loadFromStorage(),
  template: loadTemplate(),
  updatePersonalInfo: (info) =>
    set((state) => {
      const newResume = { ...state.resume, personalInfo: { ...state.resume.personalInfo, ...info } };
      saveToStorage(newResume);
      return { resume: newResume };
    }),
  updateSummary: (summary) =>
    set((state) => {
      const newResume = { ...state.resume, summary };
      saveToStorage(newResume);
      return { resume: newResume };
    }),
  addEducation: (edu) =>
    set((state) => {
      const newResume = { ...state.resume, education: [...state.resume.education, edu] };
      saveToStorage(newResume);
      return { resume: newResume };
    }),
  removeEducation: (id) =>
    set((state) => {
      const newResume = { ...state.resume, education: state.resume.education.filter((e) => e.id !== id) };
      saveToStorage(newResume);
      return { resume: newResume };
    }),
  addExperience: (exp) =>
    set((state) => {
      const newResume = { ...state.resume, experience: [...state.resume.experience, exp] };
      saveToStorage(newResume);
      return { resume: newResume };
    }),
  removeExperience: (id) =>
    set((state) => {
      const newResume = { ...state.resume, experience: state.resume.experience.filter((e) => e.id !== id) };
      saveToStorage(newResume);
      return { resume: newResume };
    }),
  addProject: (proj) =>
    set((state) => {
      const newResume = { ...state.resume, projects: [...state.resume.projects, proj] };
      saveToStorage(newResume);
      return { resume: newResume };
    }),
  removeProject: (id) =>
    set((state) => {
      const newResume = { ...state.resume, projects: state.resume.projects.filter((p) => p.id !== id) };
      saveToStorage(newResume);
      return { resume: newResume };
    }),
  updateSkills: (skills) =>
    set((state) => {
      const newResume = { ...state.resume, skills };
      saveToStorage(newResume);
      return { resume: newResume };
    }),
  updateLinks: (links) =>
    set((state) => {
      const newResume = { ...state.resume, links: { ...state.resume.links, ...links } };
      saveToStorage(newResume);
      return { resume: newResume };
    }),
  setTemplate: (template) =>
    set(() => {
      saveTemplate(template);
      return { template };
    }),
  loadSampleData: () =>
    set({
      resume: {
        personalInfo: {
          name: 'Alex Johnson',
          email: 'alex.johnson@email.com',
          phone: '(555) 123-4567',
          location: 'San Francisco, CA',
        },
        summary:
          'Full-stack software engineer with 5+ years of experience building scalable web applications. Passionate about clean code, user experience, and modern development practices.',
        education: [
          {
            id: '1',
            school: 'Stanford University',
            degree: 'Bachelor of Science',
            field: 'Computer Science',
            startDate: '2015',
            endDate: '2019',
          },
        ],
        experience: [
          {
            id: '1',
            company: 'Tech Corp',
            position: 'Senior Software Engineer',
            startDate: '2021',
            endDate: 'Present',
            description:
              'Led development of microservices architecture serving 10M+ users. Reduced API response time by 40% through optimization.',
          },
          {
            id: '2',
            company: 'StartupXYZ',
            position: 'Software Engineer',
            startDate: '2019',
            endDate: '2021',
            description:
              'Built customer-facing features using React and Node.js. Collaborated with design team to improve user engagement by 25%.',
          },
        ],
        projects: [
          {
            id: '1',
            name: 'AI Resume Builder',
            description: 'Web app that helps users create ATS-optimized resumes with AI assistance.',
            technologies: 'React, TypeScript, Node.js',
          },
          {
            id: '2',
            name: 'Task Manager Pro',
            description: 'Real-time collaborative task management tool with team features.',
            technologies: 'Next.js, PostgreSQL, WebSockets',
          },
        ],
        skills: 'JavaScript, TypeScript, React, Node.js, Python, PostgreSQL, AWS, Docker, Git',
        links: {
          github: 'github.com/alexjohnson',
          linkedin: 'linkedin.com/in/alexjohnson',
        },
      },
    }),
}));

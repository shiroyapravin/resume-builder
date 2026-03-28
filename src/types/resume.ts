export interface Education {
  id: string;
  degree: string;
  university: string;
  startYear: string;
  endYear: string;
  cgpa?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string;
  githubLink: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface ResumeData {
  personalInfo: {
    fullName: string;
    jobTitle: string;
    email: string;
    phone: string;
    address: string;
    linkedin: string;
    github: string;
  };
  summary: string;
  education: Education[];
  skills: string[];
  projects: Project[];
  experience: Experience[];
}

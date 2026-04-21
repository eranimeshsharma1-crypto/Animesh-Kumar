export interface Link {
  platform: string;
  url: string;
}

export interface Project {
  title: string;
  bullets: string[];
}

export interface Experience {
  company: string;
  location: string;
  role: string;
  dates: string;
  project?: string;
  bullets: string[];
}

export interface Achievement {
  metric: string;
  unit?: string;
  context: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  institution: string;
  dates: string;
}

export interface ResumeData {
  basics: {
    name: string;
    title: string;
    summary: string;
    location: string;
    email: string;
    phone: string;
    links: Link[];
  };
  experience: Experience[];
  achievements: Achievement[];
  skills: SkillGroup[];
  education: Education[];
  certifications: string[];
  extra: string[];
}

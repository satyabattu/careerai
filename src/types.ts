export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  type: string;
  salary: string;
  postedAt: string;
  matchResult?: {
    score: number;
    matchingSkills: string[];
    missingSkills: string[];
    learningPath: string[];
    isScam: boolean;
    scamReason?: string;
  };
}

export interface ResumeData {
  skills: string[];
  technologies: string[];
  experience: string;
  summary: string;
  rawText: string;
}

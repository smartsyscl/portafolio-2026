export interface Project {
  id: number;
  featured?: boolean;
  title: string;
  description: string;
  problem: string;
  solution: string;
  role: string;
  impact: string[];
  techStack: string[];
  liveUrl?: string;
  developmentUrl?: string;
  githubUrl?: string;
  image: string;
}

export interface Skill {
  name: string;
  icon: string; // Lucide icon name
  level: number; // 1-100
}

export interface About {
  bio: string;
  photo: string;
}

export interface ProjectMetrics {
  badge: string;
  summary: string;
  highlights: string[];
}

export interface Project {
  slug: string;
  year: string;
  title: string;
  oneLiner: string;
  role: string;
  team: string;
  stack: string[];
  problem: string[];
  decisions: {
    decision: string;
    reason: string;
  }[];
  outcome: string;
  retrospective: string[];
  liveUrl?: string;
  githubUrl?: string;
  image: string;
  imageCaption: string;
  completion?: number;
  performance?: ProjectMetrics;
  security?: ProjectMetrics;
}

export interface Experience {
  years: string;
  role: string;
  company: string;
  note?: string;
}

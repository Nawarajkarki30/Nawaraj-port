export type ProjectStatus = 
  | 'Live Product' 
  | 'Client Work' 
  | 'Personal Project' 
  | 'Academic Project' 
  | 'Academic Prototype' 
  | 'Concept / Prototype' 
  | 'In Development';

export interface Project {
  id: string;
  title: string;
  category: string;
  status: ProjectStatus;
  shortDescription: string;
  liveUrl?: string;
  githubUrl?: string;
  visualDirection: string;
  tags: string[];
  featured: boolean;
  problem: string;
  solution: string;
  roleAndContribution: string;
  verifiedCapabilities: string[];
  verifiedTechStack: string[];
  designAndTechnicalDecisions: string[];
  challengesAndLessons: string[];
  disclaimer?: string;
}

export interface Service {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  outcome?: string;
  capabilities: string[];
  workflow?: string;
  deliverables?: string[];
}

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
}

export interface ToolkitCategory {
  category: string;
  description: string;
  skills: { name: string; verifiedNote?: string }[];
}

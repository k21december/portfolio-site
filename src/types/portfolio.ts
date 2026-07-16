export type Category = "Software" | "Hardware";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  title: string;
  slug: string;
  shortTagline: string;
  category: Category;
  status: string;
  techStack: string[];
  shortSummary: string;
  fullExplanation: string;
  keyFeatures: string[];
  whyItMatters: string;
  featured: boolean;
  imagePaths: string[];
  links?: ProjectLink[];
  workingFeatures?: string[];
  plannedFeatures?: string[];
}

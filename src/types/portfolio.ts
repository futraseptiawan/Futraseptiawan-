export type ProjectCategoryId =
  | 'all'
  | 'graphic-design'
  | 'branding-promotional'
  | 'social-media'
  | 'photography-documentation'
  | 'video-content';

export interface ProjectCategory {
  id: ProjectCategoryId;
  index: string;
  label: string;
}

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  categoryId: Exclude<ProjectCategoryId, 'all'>;
  categoryLabel: string;
  sourceContext: string;
  imageSlotKey: AssetSlotKey;
  defaultImage: string;
  imageAlt: string;
  placeholderNote: string;
  overview: string;
  objective: string;
  role: string;
  creativeApproach: string;
  deliverables: string[];
  aspectClass: 'aspect-[4/3]' | 'aspect-[16/10]' | 'aspect-[3/4]';
  gridSpanClass: string;
}

export interface ExpertiseArea {
  letter: string;
  index: string;
  title: string;
  emphasis: 'Primary Expertise' | 'Core Competency' | 'Supporting Competency';
  summary: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  organization: string;
  role: string;
  contextNote: string;
  assetNote: string;
  responsibilities: string[];
  imageSlotKey: AssetSlotKey;
  defaultImage: string;
  imageAlt: string;
}

export interface SoftwareTool {
  name: string;
  tier: 'primary' | 'supporting';
  scope: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  instagram: string;
  portfolioInfo: string;
}

export type AssetSlotKey =
  | 'portrait'
  | 'project-01'
  | 'project-02'
  | 'project-03'
  | 'project-04'
  | 'project-05';

export type CustomAssetsMap = Partial<Record<AssetSlotKey, string>>;

export type VideoLinksMap = Partial<Record<AssetSlotKey, string>>;

export type ProjectLinksMap = Partial<Record<AssetSlotKey, string>>;

export interface ExperienceDesignSlot {
  image?: string;
  link?: string;
}

export type ExperienceDesignsMap = Partial<Record<string, ExperienceDesignSlot>>;

export interface PortfolioCustomization {
  contact: ContactInfo;
  customAssets: CustomAssetsMap;
  videoLinks: VideoLinksMap;
  projectLinks: ProjectLinksMap;
  experienceDesigns: ExperienceDesignsMap;
}

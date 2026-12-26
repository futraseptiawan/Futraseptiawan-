import type {
  AssetSlotKey,
  ContactInfo,
  CustomAssetsMap,
  PortfolioCustomization,
  PortfolioProject,
  ProjectCategoryId,
} from '../types/portfolio';

export const STORAGE_KEY = 'futra-portfolio-customization-v3';

export const DEFAULT_CONTACT_INFO: ContactInfo = {
  email: 'futra332@gmail.com',
  linkedin: 'https://www.linkedin.com/in/futra/',
  instagram: '@futraseptiawan',
  portfolioInfo: 'Bener Meriah, Aceh · +62 813-9649-4050',
};

export function filterProjectsByCategory(
  projects: PortfolioProject[],
  categoryId: ProjectCategoryId
): PortfolioProject[] {
  if (categoryId === 'all') {
    return projects;
  }
  return projects.filter((project) => project.categoryId === categoryId);
}

export function getAdjacentProjectId(
  projects: PortfolioProject[],
  currentId: string,
  direction: 'prev' | 'next'
): string | null {
  if (projects.length === 0) {
    return null;
  }
  const index = projects.findIndex((p) => p.id === currentId);
  if (index === -1) {
    return projects[0].id;
  }
  const delta = direction === 'next' ? 1 : -1;
  const nextIndex = (index + delta + projects.length) % projects.length;
  return projects[nextIndex].id;
}

export function clampPageIndex(index: number, totalPages: number): number {
  if (totalPages <= 0) {
    return 0;
  }
  return Math.min(Math.max(index, 0), totalPages - 1);
}

export function formatEditorialIndex(num: number): string {
  const safe = Math.max(0, Math.floor(num));
  return String(safe).padStart(2, '0');
}

export function resolveContactValue(
  rawValue: string,
  placeholderText: string
): { value: string; isPlaceholder: boolean } {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return { value: placeholderText, isPlaceholder: true };
  }
  return { value: trimmed, isPlaceholder: false };
}

export function getContactHref(
  field: keyof ContactInfo,
  rawValue: string
): string | null {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return null;
  }
  if (field === 'email') {
    return trimmed.includes('@') ? `mailto:${trimmed}` : null;
  }
  if (field === 'linkedin') {
    if (/^https?:\/\//i.test(trimmed)) {
      return trimmed;
    }
    if (/^(www\.)?linkedin\.com\//i.test(trimmed)) {
      return `https://${trimmed}`;
    }
    return null;
  }
  if (field === 'instagram') {
    if (/^https?:\/\//i.test(trimmed)) {
      return trimmed;
    }
    const handle = trimmed.replace(/^@/, '');
    return /^[a-zA-Z0-9._]+$/.test(handle)
      ? `https://instagram.com/${handle}`
      : null;
  }
  return null;
}

export function resolveAssetUrl(
  slotKey: AssetSlotKey,
  defaultUrl: string,
  customAssets: CustomAssetsMap
): { src: string; isCustom: boolean } {
  const custom = customAssets[slotKey];
  if (custom && custom.trim().length > 0) {
    return { src: custom, isCustom: true };
  }
  return { src: defaultUrl, isCustom: false };
}

export function normalizeExternalUrl(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed || /\s/.test(trimmed)) {
    return null;
  }

  let candidate = trimmed;
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(candidate)) {
    if (/^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+(\/.*)?$/.test(candidate)) {
      candidate = `https://${candidate}`;
    } else {
      return null;
    }
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return null;
    }
    return candidate;
  } catch {
    return null;
  }
}

export function createEmptyCustomization(): PortfolioCustomization {
  return {
    contact: { ...DEFAULT_CONTACT_INFO },
    customAssets: {},
    videoLinks: {},
    projectLinks: {},
    experienceDesigns: {},
  };
}

export function parseStoredCustomization(
  raw: string | null
): PortfolioCustomization {
  const fallback = createEmptyCustomization();
  if (!raw) {
    return fallback;
  }
  try {
    const parsed = JSON.parse(raw) as Partial<PortfolioCustomization>;
    const contact = parsed.contact;
    const customAssets = parsed.customAssets;
    const videoLinks = parsed.videoLinks;
    const projectLinks = parsed.projectLinks;
    const experienceDesigns = parsed.experienceDesigns;

    const cleanExperienceDesigns: PortfolioCustomization['experienceDesigns'] = {};
    if (experienceDesigns && typeof experienceDesigns === 'object') {
      for (const [key, value] of Object.entries(experienceDesigns)) {
        if (!value || typeof value !== 'object') continue;
        const entry = value as { image?: unknown; link?: unknown };
        const cleanImage =
          typeof entry.image === 'string' && entry.image.length > 0
            ? entry.image
            : undefined;
        const cleanLink =
          typeof entry.link === 'string' && entry.link.trim().length > 0
            ? entry.link.trim()
            : undefined;
        if (cleanImage || cleanLink) {
          cleanExperienceDesigns[key] = {
            ...(cleanImage ? { image: cleanImage } : {}),
            ...(cleanLink ? { link: cleanLink } : {}),
          };
        }
      }
    }

    return {
      contact: {
        email:
          typeof contact?.email === 'string' && contact.email.trim().length > 0
            ? contact.email
            : fallback.contact.email,
        linkedin:
          typeof contact?.linkedin === 'string' &&
          contact.linkedin.trim().length > 0
            ? contact.linkedin
            : fallback.contact.linkedin,
        instagram:
          typeof contact?.instagram === 'string' &&
          contact.instagram.trim().length > 0
            ? contact.instagram
            : fallback.contact.instagram,
        portfolioInfo:
          typeof contact?.portfolioInfo === 'string' &&
          contact.portfolioInfo.trim().length > 0
            ? contact.portfolioInfo
            : fallback.contact.portfolioInfo,
      },
      customAssets:
        customAssets && typeof customAssets === 'object'
          ? Object.fromEntries(
              Object.entries(customAssets).filter(
                ([, value]) => typeof value === 'string' && value.length > 0
              )
            )
          : {},
      videoLinks:
        videoLinks && typeof videoLinks === 'object'
          ? Object.fromEntries(
              Object.entries(videoLinks).filter(
                ([, value]) => typeof value === 'string' && value.trim().length > 0
              )
            )
          : {},
      projectLinks:
        projectLinks && typeof projectLinks === 'object'
          ? Object.fromEntries(
              Object.entries(projectLinks).filter(
                ([, value]) => typeof value === 'string' && value.trim().length > 0
              )
            )
          : {},
      experienceDesigns: cleanExperienceDesigns,
    };
  } catch {
    return fallback;
  }
}

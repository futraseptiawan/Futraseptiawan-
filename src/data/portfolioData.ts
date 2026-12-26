import type {
  ContactInfo,
  ExperienceItem,
  ExpertiseArea,
  PortfolioProject,
  ProcessStep,
  ProjectCategory,
  SoftwareTool,
} from '../types/portfolio';

export const PORTFOLIO_IDENTITY = {
  wordmark: 'FUTRA.',
  fullName: 'Futra Septiawan Nugraha',
  roleLineOne: 'Graphic Designer',
  roleLineTwo: '& Social Media Specialist',
  tagline: 'Turning ideas into visuals and meaningful digital content.',
  closingHeadline: 'Have an idea?\nLet’s make it visual.',
  closingMotto: 'Design with purpose. Communicate with visuals.',
  locationLabel: 'Indonesia',
  supportingCompetencies: [
    'Content Creation',
    'Photography',
    'Videography',
    'Basic Video Editing',
  ],
  portraitDefaultImage: '/src/assets/images/portrait_placeholder_mono_1798297385538.jpg',
  portraitAlt:
    'Monochrome studio portrait placeholder silhouette awaiting original photograph of Futra Septiawan Nugraha',
  portraitPlaceholderNote: 'Portrait placeholder — replace with original photograph',
};

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm Futra Septiawan Nugraha, a graphic designer with professional experience in visual communication, social media management, and digital content creation.",
  'My work involves developing visual concepts, designing promotional materials, creating social media content, and managing digital publications.',
  'I also work with photography, videography, and basic video editing to support visual content production.',
  'I believe good visual communication is not only about how things look, but also about how ideas are delivered and understood.',
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  { id: 'all', index: '00', label: 'All' },
  { id: 'graphic-design', index: '01', label: 'Graphic Design' },
  {
    id: 'branding-promotional',
    index: '02',
    label: 'Branding & Promotional Design',
  },
  { id: 'social-media', index: '03', label: 'Social Media Campaigns' },
  {
    id: 'photography-documentation',
    index: '04',
    label: 'Photography & Documentation',
  },
  { id: 'video-content', index: '05', label: 'Video Content' },
];

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    letter: 'A',
    index: '01',
    title: 'Graphic Design',
    emphasis: 'Primary Expertise',
    summary:
      'Visual communication built through clear hierarchy, disciplined grid structure, typography, and purposeful layout across print and digital formats.',
    items: [
      'Social Media Design',
      'Promotional Materials',
      'Poster Design',
      'Branding Applications',
      'Typography',
      'Layout & Composition',
      'Visual Communication',
    ],
  },
  {
    letter: 'B',
    index: '02',
    title: 'Social Media Specialist',
    emphasis: 'Core Competency',
    summary:
      'Consistent digital publishing workflow covering ideation, scheduling, audience interaction, and practical performance review.',
    items: [
      'Content Planning',
      'Content Ideation',
      'Caption Writing',
      'Content Publishing',
      'Scheduling',
      'Audience Interaction',
      'Performance Monitoring',
      'Social Media Insights',
    ],
  },
  {
    letter: 'C',
    index: '03',
    title: 'Visual Content Production',
    emphasis: 'Supporting Competency',
    summary:
      'Hands-on documentation and basic editing produced to directly support social media feeds and institutional communication.',
    items: [
      'Photography',
      'Videography',
      'Basic Video Editing',
      'Visual Documentation',
    ],
  },
];

export const SELECTED_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-graphic-design',
    index: '01',
    title: 'Public Information & Editorial Posters',
    categoryId: 'graphic-design',
    categoryLabel: 'Graphic Design',
    sourceContext: 'Original asset slot — institutional & general design work',
    imageSlotKey: 'project-01',
    defaultImage: '/src/assets/images/work_graphic_design_plate_1798297386117.jpg',
    imageAlt:
      'Minimalist monochrome flat-lay placeholder representing poster and editorial layout work',
    placeholderNote:
      'Placeholder plate — supply original poster and graphic design files before publishing.',
    overview:
      'Dedicated archive slot showcasing original poster designs, public information layouts, and typographic graphic materials created for institutional and digital communication.',
    objective:
      'Deliver clear, easily understood messages through structured typography, balanced spacing, and readable visual hierarchy.',
    role: 'Graphic Designer — concept layout, typographic hierarchy, and final print/digital artwork preparation.',
    creativeApproach:
      'Apply disciplined alignment, strong figure-ground contrast, and concise visual framing so readers grasp the core announcement immediately.',
    deliverables: [
      'Poster layouts (print & digital formats)',
      'Public information graphic materials',
      'Carousel and single-image announcement graphics',
    ],
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'md:col-span-7',
  },
  {
    id: 'proj-branding-promotional',
    index: '02',
    title: 'Promotional Materials & Brand Applications',
    categoryId: 'branding-promotional',
    categoryLabel: 'Branding & Promotional Design',
    sourceContext: 'Original asset slot — café & promotional design work',
    imageSlotKey: 'project-02',
    defaultImage: '/src/assets/images/work_branding_promo_plate_1798297388276.jpg',
    imageAlt:
      'Minimalist monochrome still-life placeholder of unbranded stationery and packaging materials',
    placeholderNote:
      'Placeholder plate — supply original Baizan Koffie or promotional artwork files.',
    overview:
      'Dedicated archive slot for original promotional materials and practical branding applications produced to maintain visual consistency across customer-facing touchpoints.',
    objective:
      'Support promotional announcements and brand recognition with cohesive, legible layouts tailored for both digital feeds and physical print use.',
    role: 'Graphic Designer — visual adaptation, promotional layout design, and artwork export in CorelDRAW.',
    creativeApproach:
      'Keep compositions restrained, focused on product clarity and clear call-to-action placement without unnecessary visual clutter.',
    deliverables: [
      'Promotional posters and flyers',
      'Consistent brand-application templates',
      'Menu or announcement visual adaptations',
    ],
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'md:col-span-5',
  },
  {
    id: 'proj-social-media',
    index: '03',
    title: 'Social Media Content Series & Publishing',
    categoryId: 'social-media',
    categoryLabel: 'Social Media Campaigns',
    sourceContext: 'Original asset slot — Baizan Koffie & Kejaksaan Negeri Bener Meriah',
    imageSlotKey: 'project-03',
    defaultImage: '/src/assets/images/work_social_media_plate_1798297388007.jpg',
    imageAlt:
      'Minimalist monochrome overhead flat-lay placeholder representing social media planning and mobile publishing',
    placeholderNote:
      'Placeholder plate — supply original social media feed screenshots and caption samples.',
    overview:
      'Dedicated archive slot presenting planned social media posts, recurring feed formats, caption writing, and structured publishing schedules.',
    objective:
      'Maintain an active, informative, and visually coherent digital presence aligned with audience expectations and communication goals.',
    role: 'Social Media Specialist & Designer — content ideation, graphic design, caption writing, scheduling, publishing, and monitoring.',
    creativeApproach:
      'Plan content topics in advance, pair clean visual templates with straightforward captions, and observe audience response to guide subsequent posts.',
    deliverables: [
      'Planned social media feed series',
      'Post visuals and carousel decks',
      'Captions and publication schedules',
    ],
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'md:col-span-5',
  },
  {
    id: 'proj-photography',
    index: '04',
    title: 'Product, Café & Activity Documentation',
    categoryId: 'photography-documentation',
    categoryLabel: 'Photography & Documentation',
    sourceContext: 'Original asset slot — Baizan Koffie & institutional activities',
    imageSlotKey: 'project-04',
    defaultImage: '/src/assets/images/work_photography_baizan_plate_1798297385866.jpg',
    imageAlt:
      'Monochrome documentary photograph placeholder of a coffee pour-over carafe and ceramic cup',
    placeholderNote:
      'Placeholder plate — supply authentic Baizan Koffie café/product photos or institutional activity documentation.',
    overview:
      'Dedicated archive slot highlighting photography and on-location visual documentation supporting café promotions and institutional publications.',
    objective:
      'Capture authentic atmosphere, product details, and key activity moments ready for direct use in social media posts and informational graphics.',
    role: 'Photographer & Content Creator — framing, natural-light capture, and basic image preparation.',
    creativeApproach:
      'Rely on natural window light, uncluttered compositions, and candid timing to keep photographic assets honest and adaptable to layout overlays.',
    deliverables: [
      'Product and café atmosphere photographs',
      'Institutional activity documentation stills',
      'Social-ready cropped image sets',
    ],
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'md:col-span-7',
  },
  {
    id: 'proj-video-content',
    index: '05',
    title: 'Short-Form Video Content',
    categoryId: 'video-content',
    categoryLabel: 'Video Content',
    sourceContext: 'Original asset slot — videography & basic CapCut editing',
    imageSlotKey: 'project-05',
    defaultImage: '/src/assets/images/work_video_production_plate_1798297386968.jpg',
    imageAlt:
      'Minimalist monochrome studio placeholder of a handheld rig and compact light',
    placeholderNote:
      'Placeholder plate — supply original video thumbnails or still frames exported from video shoots.',
    overview:
      'Dedicated archive slot for supporting short-form video reels and visual documentation clips assembled through basic editing.',
    objective:
      'Provide straightforward, timely video updates that complement static graphic design work across social media platforms.',
    role: 'Videographer & Basic Video Editor — video capture, simple clip sequencing, basic trimming, text overlays, and export in CapCut.',
    creativeApproach:
      'Prioritize steady framing, clear narrative sequencing, and concise duration suited for mobile viewing—explicitly kept within practical basic video editing.',
    deliverables: [
      'Short-form vertical social video clips',
      'Basic trimmed activity highlight videos',
      'Simple captioned promotional cutdowns',
    ],
    aspectClass: 'aspect-[16/10]',
    gridSpanClass: 'md:col-span-12',
  },
];

export const PROFESSIONAL_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-baizan-koffie',
    index: '01',
    organization: 'Baizan Koffie',
    role: 'Graphic Design & Social Media Management',
    contextNote: 'Commercial café & beverage visual communication',
    assetNote: 'Replace reference plate with original Baizan Koffie visual materials.',
    imageSlotKey: 'project-04',
    defaultImage: '/src/assets/images/work_photography_baizan_plate_1798297385866.jpg',
    imageAlt: 'Placeholder plate representing Baizan Koffie café and product photography',
    responsibilities: [
      'Social media graphic design',
      'Promotional materials',
      'Content ideation',
      'Caption writing',
      'Social media publishing',
      'Product and café photography',
      'Video production',
      'Basic video editing',
      'Social media performance monitoring',
    ],
  },
  {
    id: 'exp-kejaksaan',
    index: '02',
    organization: 'Kejaksaan Negeri Bener Meriah',
    role: 'Social Media Administration & Graphic Design',
    contextNote: 'Public institution — Intelligence Division communication support',
    assetNote: 'Replace reference plate with authentic institutional materials and documentation.',
    imageSlotKey: 'project-01',
    defaultImage: '/src/assets/images/work_graphic_design_plate_1798297386117.jpg',
    imageAlt:
      'Placeholder plate representing Kejaksaan Negeri Bener Meriah institutional graphic design materials',
    responsibilities: [
      'Social media administration',
      'Institutional graphic design',
      'Public information materials',
      'Activity documentation',
      'Social media publication',
      'Visual content editing',
      'Communication support within the Intelligence Division',
    ],
  },
];

export const DEFAULT_EXPERIENCE_DESIGN_PLATES: Record<
  string,
  Array<{ slotKey: string; index: string; defaultImage: string; alt: string }>
> = {
  'exp-baizan-koffie': [
    {
      slotKey: 'exp-baizan-koffie-01',
      index: '01',
      defaultImage: '/src/assets/images/work_branding_promo_plate_1798297388276.jpg',
      alt: 'Baizan Koffie design result placeholder 01',
    },
    {
      slotKey: 'exp-baizan-koffie-02',
      index: '02',
      defaultImage: '/src/assets/images/work_photography_baizan_plate_1798297385866.jpg',
      alt: 'Baizan Koffie design result placeholder 02',
    },
    {
      slotKey: 'exp-baizan-koffie-03',
      index: '03',
      defaultImage: '/src/assets/images/work_social_media_plate_1798297388007.jpg',
      alt: 'Baizan Koffie design result placeholder 03',
    },
  ],
  'exp-kejaksaan': [
    {
      slotKey: 'exp-kejaksaan-01',
      index: '01',
      defaultImage: '/src/assets/images/work_graphic_design_plate_1798297386117.jpg',
      alt: 'Kejaksaan Negeri Bener Meriah design result placeholder 01',
    },
    {
      slotKey: 'exp-kejaksaan-02',
      index: '02',
      defaultImage: '/src/assets/images/work_social_media_plate_1798297388007.jpg',
      alt: 'Kejaksaan Negeri Bener Meriah design result placeholder 02',
    },
    {
      slotKey: 'exp-kejaksaan-03',
      index: '03',
      defaultImage: '/src/assets/images/work_branding_promo_plate_1798297388276.jpg',
      alt: 'Kejaksaan Negeri Bener Meriah design result placeholder 03',
    },
  ],
};

export const SOFTWARE_TOOLS: SoftwareTool[] = [
  {
    name: 'CorelDRAW',
    tier: 'primary',
    scope: 'Primary Design Software',
    description:
      'Main production environment for social media layouts, posters, promotional materials, branding applications, typography, and print-ready vector artwork.',
  },
  {
    name: 'Adobe Photoshop',
    tier: 'supporting',
    scope: 'Supporting Software',
    description:
      'Used for photo adjustments, retouching, image preparation, and supporting raster visual compositions.',
  },
  {
    name: 'Adobe Illustrator',
    tier: 'supporting',
    scope: 'Supporting Software',
    description:
      'Used for supporting vector assets, icons, and graphic element refinements alongside CorelDRAW workflows.',
  },
  {
    name: 'CapCut',
    tier: 'supporting',
    scope: 'Supporting Software — Basic Video Editing',
    description:
      'Used specifically for basic video editing such as clip assembly, trimming, simple captions, and social media cutdowns—not advanced professional post-production.',
  },
];

export const DESIGN_PROCESS: ProcessStep[] = [
  {
    index: '01',
    title: 'Understand',
    description:
      'Understanding the project, audience, and communication objectives.',
  },
  {
    index: '02',
    title: 'Explore',
    description: 'Developing ideas and exploring visual directions.',
  },
  {
    index: '03',
    title: 'Create',
    description: 'Executing the visual design and content.',
  },
  {
    index: '04',
    title: 'Deliver',
    description: 'Preparing and publishing the final materials.',
  },
];

export const DEFAULT_CONTACT_PLACEHOLDERS: ContactInfo = {
  email: 'futra332@gmail.com',
  linkedin: 'https://www.linkedin.com/in/futra/',
  instagram: '@futraseptiawan',
  portfolioInfo: 'Bener Meriah, Aceh · +62 813-9649-4050',
};

export const CONTACT_FIELD_META: Array<{
  key: keyof ContactInfo;
  label: string;
  placeholderDisplay: string;
  inputPlaceholder: string;
}> = [
  {
    key: 'email',
    label: 'Professional Email',
    placeholderDisplay: '[Add professional email]',
    inputPlaceholder: 'name@domain.com',
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    placeholderDisplay: '[Add LinkedIn profile URL]',
    inputPlaceholder: 'https://linkedin.com/in/your-profile',
  },
  {
    key: 'instagram',
    label: 'Instagram',
    placeholderDisplay: '[Add Instagram handle]',
    inputPlaceholder: '@yourhandle',
  },
  {
    key: 'portfolioInfo',
    label: 'Portfolio Contact Information',
    placeholderDisplay: '[Add location, availability, or phone]',
    inputPlaceholder: 'Bener Meriah / Aceh, Indonesia · Available for opportunities',
  },
];

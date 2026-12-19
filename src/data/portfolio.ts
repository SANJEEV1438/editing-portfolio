export interface NavItem {
  label: string;
  href: string;
}

export interface GlanceItem {
  value: string;
  label: string;
  sublabel: string;
}

export interface WorkItem {
  id: string;
  title: string;
  category:
    | 'Cinematic Video Editing'
    | 'Promotional Video Editing'
    | 'Creative Content'
    | 'Motion Graphics'
    | 'Visual Storytelling'
    | 'Cinematography';
  shortDesc: string;
  fullDesc: string;
  imageKey: 'web' | 'uiux' | 'video' | 'cinema' | 'creative';
  objectPosition?: string;
  tags: string[];
  externalUrl?: string;
  externalLabel?: string;
}

export interface ServiceItem {
  num: string;
  title: string;
  badge?: string;
  description: string;
  focus: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
}

export interface ToolItem {
  code: string;
  name: string;
  bg: string;
  fg: string;
  category: string;
}

export const SITE_CONFIG = {
  fullName: 'SANJEEV SIVALINGAM',
  displayName: 'SANJEEV S.',
  logoFirstChar: 'S',
  logoRest: 'ANJEEV S.',
  location: 'Thanjavur, Tamil Nadu, India',
  roles: ['VIDEO EDITOR', 'VISUAL STORYTELLER', 'CINEMATOGRAPHER'],
  tagline: 'Every Frame Tells a Story. I Make Every Frame Count.',
  supportingStatement:
    'Crafting visuals, shaping stories and creating experiences through the art of editing.',
  heroKicker: 'VIDEO EDITOR • VISUAL STORYTELLER • THANJAVUR, INDIA',
  heroHeadline: 'Turning Footage Into Experiences.',
  heroSupporting:
    'Creative video editing and visual storytelling crafted with precision, rhythm and cinematic vision.',
  preloaderStatement: 'EVERY FRAME TELLS A STORY.',
  intro:
    "I'm Sanjeev Sivalingam, a creative video editor passionate about visual storytelling, cinematic editing and creative content production. I believe editing is more than arranging clips. It's about creating emotions, building rhythm and transforming ordinary footage into meaningful visual experiences. From cinematic sequences to promotional content, I focus on storytelling, timing, transitions, sound and visual presentation.",
  aboutParagraphs: [
    "I'm Sanjeev Sivalingam, a creative individual passionate about video editing, cinematography and visual storytelling.",
    'My interest lies in understanding how visuals, sound, transitions and timing come together to create a powerful story.',
    'I enjoy experimenting with different editing styles, cinematic compositions and creative approaches to content production.',
    'For me, every project is an opportunity to explore new ideas and communicate through visuals.',
  ],
  youtubePlaylistUrl:
    'https://youtube.com/playlist?list=PLRJgvB4JBjeAPaPDuIpk5jUcimM70ycIS',
  youtubePlaylistEmbedUrl:
    'https://www.youtube.com/embed/videoseries?list=PLRJgvB4JBjeAPaPDuIpk5jUcimM70ycIS',
  contact: {
    email: 'sanjeevsivalingam1438@gmail.com',
    phone: '+91 8778058523',
    phoneHref: 'tel:+918778058523',
    whatsappUrl: 'https://wa.me/918778058523',
  },
  footerSummary: 'VIDEO EDITOR | VISUAL STORYTELLER | CINEMATOGRAPHER',
  footerTagline: 'Crafting stories, one frame at a time.',
  copyright: '© 2026 Sanjeev Sivalingam. All Rights Reserved.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', href: '#hero' },
  { label: 'WORK', href: '#projects' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SERVICES', href: '#services' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'SHOWREEL', href: '#showreel' },
  { label: 'CONTACT', href: '#contact' },
];

export const GLANCE_ITEMS: GlanceItem[] = [
  {
    value: '3',
    label: 'CORE DISCIPLINES',
    sublabel: 'Video Editing • Storytelling • Cinematography',
  },
  {
    value: '7',
    label: 'CREATIVE SERVICES',
    sublabel: 'Cinematic • Promo • Reels • Motion',
  },
  {
    value: '6',
    label: 'PRODUCTION CATEGORIES',
    sublabel: 'Narrative • Commercial • Visuals',
  },
];

export const WORK_CATEGORIES = [
  'All',
  'Cinematic Video Editing',
  'Promotional Video Editing',
  'Creative Content',
  'Motion Graphics',
  'Visual Storytelling',
  'Cinematography',
] as const;

export const SELECTED_WORKS: WorkItem[] = [
  {
    id: 'cinematic-editing-reel',
    title: 'Cinematic Editing & Narrative Cuts',
    category: 'Cinematic Video Editing',
    shortDesc: 'Rhythmic pacing, seamless transitions, and mood-driven visual sequences.',
    fullDesc:
      'A curated collection of my video editing works exploring narrative pacing, emotional rhythm, atmospheric sound synchronization, and cohesive visual transitions. Watch the full playlist on YouTube.',
    imageKey: 'video',
    tags: ['Cinematic Editing', 'Pacing & Rhythm', 'Sound Sync', 'Transitions'],
    externalUrl: 'https://youtube.com/playlist?list=PLRJgvB4JBjeAPaPDuIpk5jUcimM70ycIS',
    externalLabel: 'Watch Editing Playlist',
  },
  {
    id: 'cinematography-framing',
    title: 'Cinematography & Visual Framing',
    category: 'Cinematography',
    shortDesc: 'Camera composition, dramatic lighting, and perspective-driven storytelling.',
    fullDesc:
      'Exploring visual storytelling through intentional camera framing, depth of field, moody crimson and shadow lighting, and creative direction.',
    imageKey: 'cinema',
    tags: ['Cinematography', 'Camera Framing', 'Lighting', 'Composition'],
  },
  {
    id: 'promotional-video-cuts',
    title: 'Promotional & Brand Video Cuts',
    category: 'Promotional Video Editing',
    shortDesc: 'High-impact promotional edits crafted for digital platforms and audiences.',
    fullDesc:
      'Transforming raw footage into crisp promotional edits with dynamic hooks, clean visual hierarchy, and engaging audio-visual flow.',
    imageKey: 'web',
    tags: ['Promotional Editing', 'Visual Presentation', 'Digital Platforms'],
    externalUrl: 'https://youtube.com/playlist?list=PLRJgvB4JBjeAPaPDuIpk5jUcimM70ycIS',
    externalLabel: 'Watch on YouTube',
  },
  {
    id: 'motion-graphics-titles',
    title: 'Motion Graphics & Title Sequences',
    category: 'Motion Graphics',
    shortDesc: 'Animated typography, layered visual elements, and kinetic motion compositions.',
    fullDesc:
      'Designing expressive animated titles, graphic overlays, and layered motion compositions that elevate story clarity and visual impact.',
    imageKey: 'uiux',
    tags: ['Motion Graphics', 'Animated Titles', 'Visual Elements'],
  },
  {
    id: 'visual-storytelling-series',
    title: 'Visual Storytelling & Sequencing',
    category: 'Visual Storytelling',
    shortDesc: 'Shaping emotion and meaning through intentional cut timing and tone.',
    fullDesc:
      'Focusing on how visuals, sound, transitions, and timing come together to transform ordinary footage into compelling visual stories.',
    imageKey: 'video',
    tags: ['Visual Storytelling', 'Sequencing', 'Tone & Colour'],
    externalUrl: 'https://youtube.com/playlist?list=PLRJgvB4JBjeAPaPDuIpk5jUcimM70ycIS',
    externalLabel: 'Watch Playlist',
  },
  {
    id: 'creative-social-content',
    title: 'Creative Short-Form & Reels',
    category: 'Creative Content',
    shortDesc: 'Engaging short-form edits built for retention, rhythm, and visual flair.',
    fullDesc:
      'Crafting tight, expressive short-form videos and reels designed to capture attention in the opening frames and sustain viewer engagement.',
    imageKey: 'cinema',
    tags: ['Short-Form', 'Reels', 'Creative Direction'],
    externalUrl: 'https://youtube.com/playlist?list=PLRJgvB4JBjeAPaPDuIpk5jUcimM70ycIS',
    externalLabel: 'Watch on YouTube',
  },
];

export const ABOUT_INTERESTS = [
  'Video Editing',
  'Visual Storytelling',
  'Cinematography',
  'Cinematic Transitions',
  'Pacing & Rhythm',
  'Audio Synchronisation',
  'Colour & Mood',
  'Creative Content Production',
];

export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: 'VIDEO EDITING',
    badge: 'CORE',
    description:
      'Professional editing with attention to storytelling, pacing, transitions, audio and visual consistency.',
    focus: 'Storytelling • Pacing • Audio',
  },
  {
    num: '02',
    title: 'CINEMATIC EDITING',
    badge: 'CORE',
    description:
      'Creating cinematic sequences through visual composition, colour, timing and sound.',
    focus: 'Composition • Colour • Sound',
  },
  {
    num: '03',
    title: 'PROMOTIONAL VIDEO EDITING',
    description:
      'Editing promotional videos and engaging visual content for brands and digital platforms.',
    focus: 'Promos • Digital • Impact',
  },
  {
    num: '04',
    title: 'SOCIAL MEDIA CONTENT',
    description:
      'Creating engaging short-form videos, reels and digital content.',
    focus: 'Reels • Shorts • Retention',
  },
  {
    num: '05',
    title: 'MOTION GRAPHICS',
    description:
      'Creating visually engaging animated titles, graphic elements and motion-based compositions.',
    focus: 'Titles • Graphics • Motion',
  },
  {
    num: '06',
    title: 'VISUAL STORYTELLING',
    description:
      'Transforming raw footage into meaningful stories through creative editing decisions.',
    focus: 'Narrative • Emotion • Rhythm',
  },
  {
    num: '07',
    title: 'CINEMATOGRAPHY',
    description:
      'Exploring framing, camera movement, composition, lighting and visual storytelling.',
    focus: 'Framing • Lighting • Movement',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'editing',
    title: 'EDITING',
    subtitle: 'Cut, Rhythm & Sound',
    description:
      'Shaping raw footage into cohesive narratives through deliberate timing, clean transitions, and synchronized audio.',
    items: [
      'Video Editing',
      'Timeline Editing',
      'Storytelling',
      'Pacing and Rhythm',
      'Transitions',
      'Audio Synchronisation',
      'Video Sequencing',
    ],
  },
  {
    id: 'visual',
    title: 'VISUAL',
    subtitle: 'Camera, Light & Tone',
    description:
      'Crafting atmospheric visuals through intentional framing, lighting balance, colour mood, and cinematic composition.',
    items: [
      'Cinematography',
      'Visual Composition',
      'Colour Grading',
      'Lighting',
      'Camera Framing',
      'Visual Storytelling',
    ],
  },
  {
    id: 'creative',
    title: 'CREATIVE',
    subtitle: 'Direction & Production',
    description:
      'Developing engaging promotional edits, short-form content, and motion graphics tailored for modern audiences.',
    items: [
      'Creative Direction',
      'Content Creation',
      'Promotional Editing',
      'Social Media Content',
      'Motion Graphics',
    ],
  },
];

// Configurable Creative Toolkit — update applications and equipment here anytime
export const TOOLKIT_ROW_1: ToolItem[] = [
  { code: 'TL', name: 'Non-Linear Timeline Suite', bg: '#2e0d15', fg: '#ff4d61', category: 'Video Editing' },
  { code: 'CG', name: 'Colour Grading & Look Dev', bg: '#260e18', fg: '#fb7185', category: 'Visual Tone' },
  { code: 'MG', name: 'Motion & Title Compositor', bg: '#22132e', fg: '#d89bff', category: 'Motion Graphics' },
  { code: 'Ca', name: 'Canva', bg: '#002c3d', fg: '#38bdf8', category: 'Visual Design' },
];

export const TOOLKIT_ROW_2: ToolItem[] = [
  { code: 'AU', name: 'Audio Sync & Sound Design', bg: '#1e1624', fg: '#e5e7eb', category: 'Soundscape' },
  { code: 'CM', name: 'Camera Framing & Optics', bg: '#2b120c', fg: '#f97352', category: 'Cinematography' },
  { code: 'LT', name: 'Studio & Rim Lighting', bg: '#24180c', fg: '#fbbf24', category: 'Visual Mood' },
  { code: 'SM', name: 'Short-Form & Reel Pipeline', bg: '#0b2922', fg: '#34d399', category: 'Content Delivery' },
];

export const CONTACT_PROJECT_TYPES = [
  'Cinematic Video Editing',
  'Promotional Video Editing',
  'Social Media Content / Reels',
  'Motion Graphics',
  'Visual Storytelling',
  'Cinematography / Collaboration',
] as const;

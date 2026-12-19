export const MEDIA_ASSETS = {
  editingSuite: '/src/assets/images/hero_editing_suite_1797672032754.jpg',
  neonStreet: '/src/assets/images/grade_neon_street_1797672036439.jpg',
  desertPortrait: '/src/assets/images/grade_desert_portrait_1797672035766.jpg',
  studioFilm: '/src/assets/images/grade_studio_film_1797672037258.jpg',
  motionArch: '/src/assets/images/course_motion_graphics_1797672037416.jpg',
} as const;

export interface Course {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  software: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  price: string;
  image?: string;
  visualType?: 'photo' | 'waveform';
  timecode: string;
  sceneCaption: string;
  imagePosition?: string;
  imageFilter?: string;
}

export const COURSES: Course[] = [
  {
    id: 'video-editing-fundamentals',
    index: '01',
    title: 'Video Editing Fundamentals',
    shortDesc: 'Rhythm, story structure, proxy workflows, and finishing cuts that hold retention.',
    software: 'Premiere Pro',
    difficulty: 'Beginner',
    duration: '6 WEEKS',
    price: '$199',
    image: MEDIA_ASSETS.editingSuite,
    visualType: 'photo',
    timecode: '01:04:12:08',
    sceneCaption: 'SEQ 01 / ROUGH CUT',
    imagePosition: 'center center',
  },
  {
    id: 'cinematic-color-grading',
    index: '02',
    title: 'Cinematic Color Grading',
    shortDesc: 'Node trees, Log-to-Rec.709 pipelines, skin tone isolation, and print film emulation.',
    software: 'DaVinci Resolve',
    difficulty: 'Intermediate',
    duration: '8 WEEKS',
    price: '$249',
    image: MEDIA_ASSETS.neonStreet,
    visualType: 'photo',
    timecode: '02:18:45:14',
    sceneCaption: 'NODE 06 / LOOK DEV',
    imagePosition: 'center 60%',
  },
  {
    id: 'motion-graphics-after-effects',
    index: '03',
    title: 'Motion Graphics with After Effects',
    shortDesc: 'Kinetic typography, 3D camera rigs, speed graphs, and broadcast title sequences.',
    software: 'After Effects',
    difficulty: 'Intermediate',
    duration: '8 WEEKS',
    price: '$279',
    image: MEDIA_ASSETS.motionArch,
    visualType: 'photo',
    timecode: '03:09:21:03',
    sceneCaption: 'COMP 04 / KEYFRAMES',
    imagePosition: 'center center',
  },
  {
    id: 'documentary-storytelling-edit',
    index: '04',
    title: 'Documentary & Storytelling Edit',
    shortDesc: 'Paper edits, archive pacing, interview sculpting, and emotional arc tension.',
    software: 'Premiere Pro',
    difficulty: 'Advanced',
    duration: '10 WEEKS',
    price: '$329',
    image: MEDIA_ASSETS.desertPortrait,
    visualType: 'photo',
    timecode: '04:41:02:19',
    sceneCaption: 'REEL 02 / ACT III',
    imagePosition: 'center 45%',
  },
  {
    id: 'short-form-content-mastery',
    index: '05',
    title: 'Short-Form Content Mastery',
    shortDesc: 'Pattern interrupts, hook architecture, dynamic captions, and commercial delivery.',
    software: 'Final Cut',
    difficulty: 'Beginner',
    duration: '4 WEEKS',
    price: '$149',
    image: MEDIA_ASSETS.studioFilm,
    visualType: 'photo',
    timecode: '00:00:58:22',
    sceneCaption: 'VERT 09 / HOOK CUT',
    imagePosition: 'center 30%',
  },
  {
    id: 'advanced-sound-pacing',
    index: '06',
    title: 'Advanced Sound & Pacing',
    shortDesc: 'L-cuts, J-cuts, foley layering, sub-bass tension, and loudness-compliant stems.',
    software: 'DaVinci Resolve',
    difficulty: 'Advanced',
    duration: '6 WEEKS',
    price: '$229',
    visualType: 'waveform',
    timecode: '05:12:33:11',
    sceneCaption: 'BUS A1 / MASTER MIX',
  },
];

export interface ShowcaseProject {
  id: string;
  index: string;
  title: string;
  student: string;
  course: string;
  caption: string;
  timecode: string;
  lut: string;
  camera: string;
  image: string;
  rawLabel: string;
  gradedLabel: string;
  duration: string;
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'night-rider',
    index: '01',
    title: 'Midnight Rain',
    student: 'ARUN K.',
    course: 'Cinematic Color Grading',
    caption: 'GRADED BY: ARUN K. / DAVINCI RESOLVE',
    timecode: '00:14:22:09',
    lut: 'KODAK 2383 D60',
    camera: 'ARRI ALEXA MINI · LOG-C3',
    image: MEDIA_ASSETS.neonStreet,
    rawLabel: 'RAW / LOG-C3',
    gradedLabel: 'GRADED / 2383 PRINT',
    duration: '01:48',
  },
  {
    id: 'ridge-runner',
    index: '02',
    title: 'First Light Ridge',
    student: 'MAYA LIN',
    course: 'Documentary & Storytelling Edit',
    caption: 'GRADED BY: MAYA LIN / DAVINCI RESOLVE',
    timecode: '00:42:08:17',
    lut: 'CINEON FILM SPLIT',
    camera: 'RED V-RAPTOR · 8K RAW',
    image: MEDIA_ASSETS.desertPortrait,
    rawLabel: 'RAW / R3D FLAT',
    gradedLabel: 'GRADED / WARM SPLIT',
    duration: '02:34',
  },
  {
    id: 'soundstage-prep',
    index: '03',
    title: 'Stage Four Focus',
    student: 'DEVON P.',
    course: 'Video Editing Fundamentals',
    caption: 'GRADED BY: DEVON P. / PREMIERE & RESOLVE',
    timecode: '01:07:51:04',
    lut: 'VISION3 500T EMUL',
    camera: 'SONY FX9 · S-LOG3',
    image: MEDIA_ASSETS.studioFilm,
    rawLabel: 'RAW / S-LOG3',
    gradedLabel: 'GRADED / 500T TUNGSTEN',
    duration: '01:15',
  },
];

export interface StudentReel {
  id: string;
  title: string;
  student: string;
  timecode: string;
  duration: string;
  software: string;
  image: string;
  sceneCaption: string;
}

export const STUDENT_REELS: StudentReel[] = [
  {
    id: 'reel-01',
    title: 'Concrete Rhythm',
    student: 'Tomasz W.',
    timecode: '00:01:12:18',
    duration: '00:54',
    software: 'After Effects',
    image: MEDIA_ASSETS.motionArch,
    sceneCaption: 'REEL 01 / MOTION',
  },
  {
    id: 'reel-02',
    title: 'Quiet Suite',
    student: 'Elena R.',
    timecode: '00:02:04:06',
    duration: '01:28',
    software: 'Premiere Pro',
    image: MEDIA_ASSETS.editingSuite,
    sceneCaption: 'REEL 02 / EDIT',
  },
  {
    id: 'reel-03',
    title: 'After Rain Spec',
    student: 'Karan S.',
    timecode: '00:03:49:11',
    duration: '00:46',
    software: 'DaVinci Resolve',
    image: MEDIA_ASSETS.neonStreet,
    sceneCaption: 'REEL 03 / GRADE',
  },
  {
    id: 'reel-04',
    title: 'Stage Four BTS',
    student: 'Hannah M.',
    timecode: '00:04:15:23',
    duration: '02:06',
    software: 'Premiere Pro',
    image: MEDIA_ASSETS.studioFilm,
    sceneCaption: 'REEL 04 / DOCU',
  },
];

export interface WhyUsRow {
  index: string;
  title: string;
  stat: string;
  description: string;
  detail: string;
  image: string;
  caption: string;
}

export const WHY_US_ROWS: WhyUsRow[] = [
  {
    index: '01',
    title: '1:1 FEEDBACK',
    stat: '48 HRS',
    description: 'Every project reviewed by a working editor.',
    detail: 'Frame-accurate notes directly on your exported timeline from senior editors.',
    image: MEDIA_ASSETS.editingSuite,
    caption: 'FRAME.IO REVIEW',
  },
  {
    index: '02',
    title: 'REAL BRIEFS',
    stat: '18+ RAW',
    description: 'Cut footage from live client projects, not toy exercises.',
    detail: 'Download multi-cam 4K Log dailies, agency briefs, and stems from real shoots.',
    image: MEDIA_ASSETS.studioFilm,
    caption: '4K LOG DAILIES',
  },
  {
    index: '03',
    title: 'INDUSTRY TOOLS',
    stat: '3 SUITES',
    description: 'Premiere, Resolve and After Effects, with project files included.',
    detail: 'Production-ready folder structures, LUT packs, templates, and sound libraries.',
    image: MEDIA_ASSETS.motionArch,
    caption: 'PROJECT FILES',
  },
  {
    index: '04',
    title: 'PLACEMENT',
    stat: '60+ LABS',
    description: 'Portfolio review and studio introductions after graduation.',
    detail: 'Direct reel reviews with post-production supervisors across commercial studios.',
    image: MEDIA_ASSETS.desertPortrait,
    caption: 'STUDIO NETWORK',
  },
];

export interface OutcomeMetric {
  id: string;
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
  sublabel: string;
}

export const OUTCOMES: OutcomeMetric[] = [
  {
    id: 'students',
    target: 2400,
    suffix: '+',
    label: 'Students',
    sublabel: 'Trained across 42 countries',
  },
  {
    id: 'hired',
    target: 87,
    suffix: '%',
    label: 'Hired in 90 days',
    sublabel: 'Land paid editing or grading work',
  },
  {
    id: 'studios',
    target: 60,
    suffix: '+',
    label: 'Partner studios',
    sublabel: 'Hiring directly from cohorts',
  },
  {
    id: 'rating',
    target: 4.9,
    suffix: '',
    decimals: 1,
    label: 'Rating',
    sublabel: 'Verified alumni cohort score',
  },
];

export interface Testimonial {
  id: string;
  index: string;
  quote: string;
  name: string;
  role: string;
  course: string;
  rating: number;
  timecode: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    index: '01',
    quote:
      'Six weeks in, my senior mentor ripped apart a rough cut I thought was finished. That single review landed me my first agency retainer before I even exported the final module.',
    name: 'Rohan Mehta',
    role: 'Colorist, Frame Factory Studios',
    course: 'Cinematic Color Grading',
    rating: 5,
    timecode: '00:08:14:02',
  },
  {
    id: 'rev-2',
    index: '02',
    quote:
      'Every other course teaches buttons. Cuts & Frames teaches why you hold a shot for twelve frames longer, when to kill the music, and how to read a client note without guessing.',
    name: 'Claire Lindstrom',
    role: 'Lead Commercial Editor, Northcut',
    course: 'Documentary & Storytelling Edit',
    rating: 5,
    timecode: '00:12:41:19',
  },
  {
    id: 'rev-3',
    index: '03',
    quote:
      'Cutting real 4K Log dailies from actual commercial shoots gave me a reel that looked indistinguishable from editors with three years at a post house. Hired full-time in week seven.',
    name: 'Marcus Osei',
    role: 'Motion Designer, Kinetic Lab',
    course: 'Motion Graphics with After Effects',
    rating: 5,
    timecode: '00:19:03:07',
  },
];

export const ALUMNI_STUDIOS = [
  { name: 'FRAMEBOX', style: 'font-display tracking-wider text-2xl' },
  { name: 'Lumen Pictures', style: 'font-sans font-semibold tracking-tight text-lg' },
  { name: 'NORTHCUT', style: 'font-mono-tech font-semibold tracking-[0.22em] text-sm' },
  { name: 'REEL HOUSE', style: 'font-display tracking-[0.06em] text-2xl' },
  { name: 'Kinetic Lab', style: 'font-sans font-medium tracking-[0.04em] text-lg uppercase' },
  { name: 'GRAIN & CO', style: 'font-mono-tech font-medium tracking-[0.18em] text-sm' },
  { name: 'STUDIO 24', style: 'font-display tracking-[0.08em] text-2xl' },
  { name: 'Aperture Works', style: 'font-sans font-semibold tracking-tight text-base uppercase' },
];

export interface PathOption {
  id: string;
  index: string;
  prompt: string;
  subtitle: string;
  recommendedCourseId: string;
  recommendedTitle: string;
  duration: string;
  price: string;
  software: string;
}

export const PATH_OPTIONS: PathOption[] = [
  {
    id: 'edit',
    index: '01',
    prompt: 'I want to edit videos',
    subtitle: 'Story structure, pacing, multi-cam cuts, and retention.',
    recommendedCourseId: 'video-editing-fundamentals',
    recommendedTitle: 'Video Editing Fundamentals',
    duration: '6 weeks',
    price: '$199',
    software: 'Premiere Pro',
  },
  {
    id: 'color',
    index: '02',
    prompt: 'I want to color grade',
    subtitle: 'Node pipelines, skin tones, film grain, and commercial looks.',
    recommendedCourseId: 'cinematic-color-grading',
    recommendedTitle: 'Cinematic Color Grading',
    duration: '8 weeks',
    price: '$249',
    software: 'DaVinci Resolve',
  },
  {
    id: 'motion',
    index: '03',
    prompt: 'I want motion graphics',
    subtitle: 'Kinetic type, 3D rigs, transitions, and title design.',
    recommendedCourseId: 'motion-graphics-after-effects',
    recommendedTitle: 'Motion Graphics with After Effects',
    duration: '8 weeks',
    price: '$279',
    software: 'After Effects',
  },
];

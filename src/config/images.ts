import type { IllustrationKey } from './illustrations';
import { ROLE_NAME } from './site';

/**
 * Central configuration for all 16 photo slots across the site.
 * Active slots are stored as WebP (< 150KB) under /public/images/<slot-key>.webp
 * and tagged `source: 'generated'` so real photography can replace them one by one.
 * If any file fails to load at runtime, `ImageSlot` falls back to `fallbackIllustration`.
 */

export type ImageSlotKey =
  | 'hero-students'
  | 'help-desk-call'
  | 'campus'
  | 'study-group'
  | 'lecture-hall'
  | 'interview'
  | 'door-application'
  | 'door-paper'
  | 'door-competition'
  | 'product-whiteboard'
  | 'door-organisation'
  | 'student-desk'
  | 'associate-session'
  | 'mock-defence'
  | 'data-screen'
  | 'graduation';

export interface ImageSlotConfig {
  key: ImageSlotKey;
  src: string;
  alt: string;
  subjectLabel: string;
  available: boolean;
  source: 'generated' | 'supplied' | 'parked';
  fallbackIllustration: IllustrationKey;
}

export const IMAGE_SLOTS: Record<ImageSlotKey, ImageSlotConfig> = {
  'hero-students': {
    key: 'hero-students',
    src: '/images/hero-students.webp',
    alt: 'A smiling final-year student working on a laptop beside a purple notebook',
    subjectLabel: 'A smiling student working on a laptop',
    available: true,
    source: 'generated',
    fallbackIllustration: 'hero-students-scene',
  },
  'help-desk-call': {
    key: 'help-desk-call',
    src: '/images/help-desk-call.webp',
    alt: `A final-year student on a video call with a ${ROLE_NAME}, laptop open beside a notebook`,
    subjectLabel: 'Student on a video call with a mentor',
    available: true,
    source: 'generated',
    fallbackIllustration: 'help-desk-call-scene',
  },
  campus: {
    key: 'campus',
    src: '/images/campus.webp',
    alt: 'Three final-year students walking along a sunlit walkway looking over a notebook together',
    subjectLabel: 'Students walking together in warm daylight',
    available: true,
    source: 'generated',
    fallbackIllustration: 'campus-scene',
  },
  'study-group': {
    key: 'study-group',
    src: '/images/study-group.webp',
    alt: 'Three students collaborating around a wooden study table with notebooks and a laptop',
    subjectLabel: 'Students collaborating around a study table',
    available: true,
    source: 'generated',
    fallbackIllustration: 'study-group-scene',
  },
  'lecture-hall': {
    key: 'lecture-hall',
    src: '/images/lecture-hall.webp',
    alt: 'A prepared final-year student holding a purple project folder walking toward a lecture hall',
    subjectLabel: 'Prepared student carrying a purple project folder',
    available: true,
    source: 'generated',
    fallbackIllustration: 'lecture-hall-scene',
  },
  interview: {
    key: 'interview',
    src: '/images/interview.webp',
    alt: 'A confident graduate explaining her project across a desk during an interview',
    subjectLabel: 'Graduate speaking confidently in an interview',
    available: true,
    source: 'generated',
    fallbackIllustration: 'door-interview',
  },
  'door-application': {
    key: 'door-application',
    src: '/images/door-application.webp',
    alt: 'A student in a quiet study space sorting application papers and folders beside a laptop',
    subjectLabel: 'Student preparing application folders beside a laptop',
    available: true,
    source: 'generated',
    fallbackIllustration: 'door-application',
  },
  'door-paper': {
    key: 'door-paper',
    src: '/images/door-paper.webp',
    alt: 'A student writing notes with a purple pen in a notebook beside journal drafts and a laptop',
    subjectLabel: 'Student writing in a notebook beside research drafts',
    available: true,
    source: 'generated',
    fallbackIllustration: 'door-paper',
  },
  'door-competition': {
    key: 'door-competition',
    src: '/images/door-competition.webp',
    alt: 'Two students pitching their research findings on stage in front of an abstract presentation backdrop',
    subjectLabel: 'Student team pitching research on stage',
    available: true,
    source: 'generated',
    fallbackIllustration: 'door-competition',
  },
  'product-whiteboard': {
    key: 'product-whiteboard',
    src: '/images/product-whiteboard.webp',
    alt: 'Two students sketching purple flow diagrams on a clean studio whiteboard',
    subjectLabel: 'Students sketching flow boxes on a whiteboard',
    available: true,
    source: 'generated',
    fallbackIllustration: 'door-product',
  },
  'door-organisation': {
    key: 'door-organisation',
    src: '/images/door-organisation.webp',
    alt: 'A researcher sharing a findings brief with an organisation team member across a desk',
    subjectLabel: 'Researcher presenting a brief in an organisation office',
    available: true,
    source: 'generated',
    fallbackIllustration: 'door-organisation',
  },
  'student-desk': {
    key: 'student-desk',
    src: '/images/student-desk.webp',
    alt: 'A final-year student at a study desk surrounded by project papers and an open laptop',
    subjectLabel: 'Student working through drafts at a desk',
    available: true,
    source: 'generated',
    fallbackIllustration: 'student-desk-scene',
  },
  'associate-session': {
    key: 'associate-session',
    src: '/images/associate-session.webp',
    alt: `A ${ROLE_NAME} and a student working closely through project notes together`,
    subjectLabel: `${ROLE_NAME} guiding a student on a project`,
    available: true,
    source: 'generated',
    fallbackIllustration: 'associate-session-scene',
  },
  'mock-defence': {
    key: 'mock-defence',
    src: '/images/mock-defence.webp',
    alt: 'A final-year student presenting project findings to a small review group',
    subjectLabel: 'Student presenting project findings',
    available: false,
    source: 'parked',
    fallbackIllustration: 'mock-defence-scene',
  },
  'data-screen': {
    key: 'data-screen',
    src: '/images/data-screen.webp',
    alt: 'A student reviewing statistical charts on a laptop beside a purple notebook',
    subjectLabel: 'Laptop showing data analysis charts',
    available: true,
    source: 'generated',
    fallbackIllustration: 'data-screen-scene',
  },
  graduation: {
    key: 'graduation',
    src: '/images/graduation.webp',
    alt: 'Three graduates seen from behind in dark gowns with deep purple academic sashes',
    subjectLabel: 'Graduates seen from behind in gowns with purple sashes',
    available: true,
    source: 'generated',
    fallbackIllustration: 'graduation-scene',
  },
};

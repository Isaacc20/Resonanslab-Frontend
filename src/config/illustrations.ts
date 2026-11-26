/*
 * RESONANS ILLUSTRATION STYLE DEFINITION:
 * 1. Bold flat shapes and thick rounded forms matching the Resonans logo's weight—no thin outlines or clip-art look.
 * 2. Brand palette only: purple scale and off-white as the base; yellow and magenta only as small accents within their budgets, never touching.
 * 3. Prefer scenes and tactile objects over people; if people appear, keep them simple and faceless.
 */

import type { ComponentType } from 'react';
import {
  AssociateSessionSceneSvg,
  CampusSceneSvg,
  ContactSceneSvg,
  DataScreenSceneSvg,
  DoorApplicationSvg,
  DoorCompetitionSvg,
  DoorInterviewSvg,
  DoorOrganisationSvg,
  DoorPaperSvg,
  DoorProductSvg,
  ExampleBankAppSvg,
  ExampleExchangeSvg,
  ExampleFoodSvg,
  ExampleLecturesSvg,
  FaqHeaderSvg,
  GraduationSceneSvg,
  HelpDeskCallSceneSvg,
  HeroHowItWorksSvg,
  HeroResearchSupportSvg,
  HeroStudentsSceneSvg,
  JoinSceneSvg,
  LectureHallSceneSvg,
  MapDoorsSvg,
  MapSentenceSvg,
  MapStorySvg,
  MapThirtyDaysSvg,
  MockDefenceSceneSvg,
  NotFoundSceneSvg,
  PriceFreeCheckSvg,
  PriceFullSvg,
  PriceWeeklySvg,
  ReferSvg,
  StudentDeskSceneSvg,
  StudyGroupSceneSvg,
} from '../components/illustrations/SvgScenes';

export type IllustrationKey =
  | 'door-interview'
  | 'door-application'
  | 'door-paper'
  | 'door-competition'
  | 'door-product'
  | 'door-organisation'
  | 'map-sentence'
  | 'map-story'
  | 'map-doors'
  | 'map-thirty-days'
  | 'price-free-check'
  | 'price-weekly'
  | 'price-full'
  | 'example-food'
  | 'example-exchange'
  | 'example-bank-app'
  | 'example-lectures'
  | 'hero-students-scene'
  | 'help-desk-call-scene'
  | 'campus-scene'
  | 'study-group-scene'
  | 'lecture-hall-scene'
  | 'student-desk-scene'
  | 'associate-session-scene'
  | 'mock-defence-scene'
  | 'data-screen-scene'
  | 'graduation-scene'
  | 'hero-how-it-works'
  | 'hero-research-support'
  | 'faq-header'
  | 'contact-scene'
  | 'join-scene'
  | 'not-found-scene'
  | 'refer';

export interface IllustrationConfig {
  key: IllustrationKey;
  component: ComponentType;
  src?: string;
  available: boolean;
  alt: string;
}

export const ILLUSTRATIONS: Record<IllustrationKey, IllustrationConfig> = {
  'door-interview': {
    key: 'door-interview',
    component: DoorInterviewSvg,
    src: '/images/illustrations/door-interview.svg',
    available: false,
    alt: 'Two bold dialogue speech portals representing an interview conversation',
  },
  'door-application': {
    key: 'door-application',
    component: DoorApplicationSvg,
    src: '/images/illustrations/door-application.svg',
    available: false,
    alt: 'Stacked application folios with an academic seal',
  },
  'door-paper': {
    key: 'door-paper',
    component: DoorPaperSvg,
    src: '/images/illustrations/door-paper.svg',
    available: false,
    alt: 'An open academic journal spread',
  },
  'door-competition': {
    key: 'door-competition',
    component: DoorCompetitionSvg,
    src: '/images/illustrations/door-competition.svg',
    available: false,
    alt: 'Stepped stage podium blocks under a spotlight',
  },
  'door-product': {
    key: 'door-product',
    component: DoorProductSvg,
    src: '/images/illustrations/door-product.svg',
    available: false,
    alt: 'Product planning whiteboard with modular blocks',
  },
  'door-organisation': {
    key: 'door-organisation',
    component: DoorOrganisationSvg,
    src: '/images/illustrations/door-organisation.svg',
    available: false,
    alt: 'An organisation building beside a plain-language brief',
  },
  'map-sentence': {
    key: 'map-sentence',
    component: MapSentenceSvg,
    available: false,
    alt: 'One concise summary sentence block',
  },
  'map-story': {
    key: 'map-story',
    component: MapStorySvg,
    available: false,
    alt: 'A timer dial beside clear summary lines',
  },
  'map-doors': {
    key: 'map-doors',
    component: MapDoorsSvg,
    available: false,
    alt: 'Three portal doorways side by side',
  },
  'map-thirty-days': {
    key: 'map-thirty-days',
    component: MapThirtyDaysSvg,
    available: false,
    alt: 'A 30-day action calendar grid',
  },
  'price-free-check': {
    key: 'price-free-check',
    component: PriceFreeCheckSvg,
    available: false,
    alt: 'Free check summary card and checkmark badge',
  },
  'price-weekly': {
    key: 'price-weekly',
    component: PriceWeeklySvg,
    available: false,
    alt: 'Six ascending weekly payment blocks',
  },
  'price-full': {
    key: 'price-full',
    component: PriceFullSvg,
    available: false,
    alt: 'Complete Research Mentorship package',
  },
  'example-food': {
    key: 'example-food',
    component: ExampleFoodSvg,
    available: false,
    alt: 'Student food bowl and transport card blocks',
  },
  'example-exchange': {
    key: 'example-exchange',
    component: ExampleExchangeSvg,
    available: false,
    alt: 'Small business price bars and market trends',
  },
  'example-bank-app': {
    key: 'example-bank-app',
    component: ExampleBankAppSvg,
    available: false,
    alt: 'Mobile banking app screen steps',
  },
  'example-lectures': {
    key: 'example-lectures',
    component: ExampleLecturesSvg,
    available: false,
    alt: 'Lecture clock and reminder calendar block',
  },
  'hero-students-scene': {
    key: 'hero-students-scene',
    component: HeroStudentsSceneSvg,
    available: false,
    alt: 'Student laptop and study notebook shapes',
  },
  'help-desk-call-scene': {
    key: 'help-desk-call-scene',
    component: HelpDeskCallSceneSvg,
    available: false,
    alt: 'Video call screen with mentoring dialogue blocks',
  },
  'campus-scene': {
    key: 'campus-scene',
    component: CampusSceneSvg,
    available: false,
    alt: 'Modernist study arches and columns',
  },
  'study-group-scene': {
    key: 'study-group-scene',
    component: StudyGroupSceneSvg,
    available: false,
    alt: 'Students collaborating at a study table',
  },
  'lecture-hall-scene': {
    key: 'lecture-hall-scene',
    component: LectureHallSceneSvg,
    available: false,
    alt: 'Tiered study hall geometry',
  },
  'student-desk-scene': {
    key: 'student-desk-scene',
    component: StudentDeskSceneSvg,
    available: false,
    alt: 'Desk with laptop and stacked notebooks',
  },
  'associate-session-scene': {
    key: 'associate-session-scene',
    component: AssociateSessionSceneSvg,
    available: false,
    alt: 'Overlapping draft review and checklist frames',
  },
  'mock-defence-scene': {
    key: 'mock-defence-scene',
    component: MockDefenceSceneSvg,
    available: false,
    alt: 'Student presenter facing a review group',
  },
  'data-screen-scene': {
    key: 'data-screen-scene',
    component: DataScreenSceneSvg,
    available: false,
    alt: 'Laptop screen displaying statistical bars',
  },
  'graduation-scene': {
    key: 'graduation-scene',
    component: GraduationSceneSvg,
    available: false,
    alt: 'Academic mortarboard and rolled project scroll',
  },
  'hero-how-it-works': {
    key: 'hero-how-it-works',
    component: HeroHowItWorksSvg,
    available: false,
    alt: 'Ascending weekly milestones',
  },
  'hero-research-support': {
    key: 'hero-research-support',
    component: HeroResearchSupportSvg,
    available: false,
    alt: 'Modular blocks of Research Mentorship',
  },
  'faq-header': {
    key: 'faq-header',
    component: FaqHeaderSvg,
    available: false,
    alt: 'Questions and answers dialogue motif',
  },
  'contact-scene': {
    key: 'contact-scene',
    component: ContactSceneSvg,
    available: false,
    alt: 'Envelope and direct contact motif',
  },
  'join-scene': {
    key: 'join-scene',
    component: JoinSceneSvg,
    available: false,
    alt: 'Two open role portals side by side',
  },
  'not-found-scene': {
    key: 'not-found-scene',
    component: NotFoundSceneSvg,
    available: false,
    alt: 'Stepping blocks around a missing route marker',
  },
  refer: {
    key: 'refer',
    component: ReferSvg,
    available: false,
    alt: 'Personal referral link and progress milestones toward free Research Mentorship',
  },
};

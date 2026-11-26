import { PARKED } from './parked';

export interface DoorItem {
  number: string;
  name: string;
  picture: string;
  whatItTakes: string;
}

export const DOORS: DoorItem[] = [
  {
    number: '01',
    name: 'The interview',
    picture:
      'You\'re in an interview and they say, "tell us about your final-year project." You explain why it mattered, what you did and what you found, in two minutes, without looking lost. Most fresh graduates can\'t.',
    whatItTakes: PARKED.twoMinuteStory
      ? 'Your two-minute story and a mock defence.'
      : 'Explaining your project in plain words, in about two minutes.',
  },
  {
    number: '02',
    name: 'The application',
    picture:
      'A graduate school scholarship or fellowship asks for your research proposal or writing sample. You already have a real topic, real findings, and a defence behind you.',
    whatItTakes: PARKED.nextStepsMap
      ? 'Your finished project, a clean abstract, and a supervisor who can speak for it.'
      : 'Your finished project, a plain-words summary, and a supervisor who can speak for it.',
  },
  {
    number: '03',
    name: 'The paper',
    picture:
      'Your project sits with an Associate or a faculty co-author and becomes a journal paper or a conference submission after graduation.',
    whatItTakes:
      'Strong data, supervisor agreement, and extra work after submission. We show you which parts are strong enough.',
  },
  {
    number: '04',
    name: 'The competition',
    picture:
      'Your project enters a student research competition, a pitch challenge, or a national essay prize.',
    whatItTakes: PARKED.nextStepsMap
      ? 'A one-page pitch built from your findings. We point you to the kinds of competitions that fit.'
      : 'A short pitch built from your findings. We show you which kinds of competition fit.',
  },
  {
    number: '05',
    name: 'The product',
    picture:
      "Say your project studies why students skip lectures. Behind that is a problem real people have. Spot it, check whether people would pay for a fix, and you've started a product, a service or a small business.",
    whatItTakes:
      "A one-page description of the problem and who has it. Building it is your next step. Not every project should become a business, and we'll tell you honestly if yours shouldn't.",
  },
  {
    number: '06',
    name: 'The organisation',
    picture:
      'You send a one-page brief of your findings to an organisation that works in that space: a school, an NGO, a clinic, a local council, or a company.',
    whatItTakes:
      'Findings clear enough to read in two minutes, and a clean way to share them.',
  },
];

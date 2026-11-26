import {
  BOOKING_STATUS,
  PAYMENT_OPTIONS,
  PROGRAM_NAME,
  REFERRAL_RULES_NOTE,
  REFERRAL_TARGET,
  ROLE_NAME,
} from './site';
import { isConfigured } from './setup';
import type { AccordionItem } from '../components/Accordion';

export type FaqGroupName =
  | 'The work'
  | 'Prices and payment'
  | 'Is it right for me?'
  | 'Your information';

export interface GroupedFaqItem extends AccordionItem {
  group: FaqGroupName;
  hidden?: boolean;
}

const RAW_FAQ_ITEMS: GroupedFaqItem[] = [
  // Group 1: The work
  {
    group: 'The work',
    question: 'Is this ghostwriting?',
    answer: `No. You stay the author. Your ${ROLE_NAME} never writes or drafts your work.`,
  },
  {
    group: 'The work',
    question: 'What does "beyond the paper" mean?',
    answer:
      'Your project doesn’t have to end at submission. It can open six doors: an interview, an application, a paper, a competition, a product, or a conversation with an organisation. See Beyond the paper for each one. We help you get the project to that standard and show you which doors fit yours.',
  },
  {
    group: 'The work',
    question: 'Will this get me a job or a place?',
    answer:
      "No one can promise that, and we won't. We make sure you finish with research you understand, can defend and can explain clearly, which is what interviews and applications ask for.",
  },
  {
    group: 'The work',
    question: 'Can my project become a business?',
    answer:
      "It can start as one. Every project studies something real. We help you spot the real-life problem behind your topic and judge whether it's worth solving. Building and running it is your next step, and not every project should become a business. We'll tell you honestly if yours shouldn't.",
  },
  {
    group: 'The work',
    question: 'Can I publish my project?',
    answer:
      "Often a strong project can become a paper or conference submission, usually with your supervisor's agreement. It takes extra work after submission, and your school may have rules. We show you which parts are strong enough.",
  },
  {
    group: 'The work',
    question: 'Will you build my product?',
    answer:
      "No. We help you spot the problem and judge whether it's worth solving. Building it is your next step.",
  },
  {
    group: 'The work',
    question: 'Does it include help with data analysis?',
    answer:
      "Yes. We help you choose a method, use a tool and understand your results. Which tool you use doesn't matter.",
  },

  // Group 2: Prices and payment
  {
    group: 'Prices and payment',
    question: 'What does the free check cost?',
    answer: "Nothing. It's normally ₦5,000, and it's free.",
  },
  {
    group: 'Prices and payment',
    question: `How much is the ${PROGRAM_NAME}?`,
    answer: `₦5,000 a week, and six weekly payments cover the full ${PROGRAM_NAME}. Or ₦27,250 once.`,
  },
  {
    group: 'Prices and payment',
    question: 'How do I pay?',
    answer: isConfigured(PAYMENT_OPTIONS)
      ? `You can pay ₦5,000 a week or ₦27,250 once, at checkout. ${PAYMENT_OPTIONS}`
      : 'You can pay ₦5,000 a week or ₦27,250 once, at checkout.',
  },
  {
    group: 'Prices and payment',
    question: 'How does the referral offer work?',
    answer: `Ask us for your personal link and share it with students. When ${REFERRAL_TARGET} of them have completed a free call, your full ${PROGRAM_NAME} is free. ${REFERRAL_RULES_NOTE}`,
  },
  {
    group: 'Prices and payment',
    question: 'How do I get my link?',
    answer: "Message us on WhatsApp or email. We'll make you a link of your own.",
  },

  // Group 3: Is it right for me?
  {
    group: 'Is it right for me?',
    question: 'Where do you work?',
    answer:
      'Fully online. You can join from anywhere in Nigeria, and sessions happen by video call.',
  },
  {
    group: 'Is it right for me?',
    question: 'Will this work for my kind of project?',
    answer:
      "We work best with survey projects and projects that use existing data. Not sure yours fits? Book a free check and we'll tell you honestly.",
  },
  {
    group: 'Is it right for me?',
    question: 'When can I book?',
    answer: `${BOOKING_STATUS}.`,
    hidden: !isConfigured(BOOKING_STATUS),
  },
  {
    group: 'Is it right for me?',
    question: "What if I'm almost at submission?",
    answer:
      "Book a free check and say so. We'll tell you what is realistic.",
  },

  // Group 4: Your information
  {
    group: 'Your information',
    question: 'What happens to my information?',
    answer:
      `We only use it to run your free check and ${PROGRAM_NAME}. See our Privacy page.`,
  },
];

export const FAQ_GROUP_ORDER: FaqGroupName[] = [
  'The work',
  'Prices and payment',
  'Is it right for me?',
  'Your information',
];

export const FAQ_ITEMS: AccordionItem[] = RAW_FAQ_ITEMS.filter((item) => !item.hidden).map(
  ({ question, answer }) => ({ question, answer })
);

export const FAQ_GROUPS: Array<{ name: FaqGroupName; id: string; items: AccordionItem[] }> =
  FAQ_GROUP_ORDER.map((groupName, idx) => ({
    name: groupName,
    id: `faq-group-${idx + 1}`,
    items: RAW_FAQ_ITEMS.filter((item) => !item.hidden && item.group === groupName).map(
      ({ question, answer }) => ({ question, answer })
    ),
  })).filter((g) => g.items.length > 0);

export const HOME_FAQ_ITEMS: AccordionItem[] = FAQ_ITEMS.filter((item) =>
  [
    'What does "beyond the paper" mean?',
    'Will this get me a job or a place?',
    'Can my project become a business?',
  ].includes(item.question)
);

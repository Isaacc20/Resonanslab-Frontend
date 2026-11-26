/**
 * Feature flags for program details that are currently parked.
 * Flip any flag to `true` to restore the original copy and routes.
 */
export const PARKED = {
  howItWorksPage: false,
  weeklyTimeline: false,
  weeklySessionDetails: false,
  programLength: false,
  nextStepsMap: false,
  twoMinuteStory: false,
  mockDefence: false,
} as const;

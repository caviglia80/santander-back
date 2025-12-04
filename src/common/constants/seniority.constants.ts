export const SENIORITY_LEVELS = ['junior', 'senior'] as const;

export type SeniorityLevel = (typeof SENIORITY_LEVELS)[number];

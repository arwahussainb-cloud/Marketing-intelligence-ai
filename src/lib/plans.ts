// Monthly analysis limits per plan. Proposed values to test — adjust once real costs are measured.
export const PLAN_LIMITS = {
  free: { label: "Free", analysesPerMonth: 2 },
  starter: { label: "Starter", analysesPerMonth: 10 },
  professional: { label: "Professional", analysesPerMonth: 40 },
  agency: { label: "Agency", analysesPerMonth: 150 },
} as const;

export type Plan = keyof typeof PLAN_LIMITS;

export function monthStartUtc(d = new Date()) {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString();
}

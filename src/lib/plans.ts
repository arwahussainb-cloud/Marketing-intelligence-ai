// Monthly analysis limits per plan. Proposed values to test — adjust once real costs are measured.
// Prices are proposed (to test), in Indian rupees per month.
export const PLAN_LIMITS = {
  free: {
    label: "Free", priceInr: 0, analysesPerMonth: 2,
    features: ["Business analysis (limited)", "One ICP report", "Limited strategy generations"],
  },
  starter: {
    label: "Starter", priceInr: 499, analysesPerMonth: 10,
    features: ["Business analysis", "ICP intelligence", "Marketing opportunities", "Limited AI usage"],
  },
  professional: {
    label: "Professional", priceInr: 1499, analysesPerMonth: 40,
    features: ["Everything in Starter", "Customer discovery", "Personalised outreach", "Advanced strategies", "Higher limits"],
  },
  agency: {
    label: "Agency / Business", priceInr: 3999, analysesPerMonth: 150,
    features: ["Everything in Professional", "Multiple client projects", "Higher research limits", "Exportable reports", "Team access"],
  },
} as const;

export type Plan = keyof typeof PLAN_LIMITS;

export function monthStartUtc(d = new Date()) {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString();
}

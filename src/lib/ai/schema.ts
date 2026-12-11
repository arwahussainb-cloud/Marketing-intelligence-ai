import { z } from "zod";

// Every finding says whether it was verified from a source or is an assumption.
const Finding = z.object({
  text: z.string(),
  basis: z.enum(["verified", "assumption"]),
  source_url: z.string().nullable().describe("Public URL that supports a verified finding; null for assumptions"),
});

const Section = z.object({
  available: z.boolean().describe("false when no reliable public information was found"),
  summary: z.string().describe("2-4 sentences. If not available, say exactly what is missing."),
  findings: z.array(Finding),
});

const Competitor = z.object({
  name: z.string(),
  website: z.string().nullable(),
  why_competitor: z.string(),
  basis: z.enum(["verified", "assumption"]),
  source_url: z.string().nullable(),
});

export const AnalysisSchema = z.object({
  business_overview: Section,
  products_and_services: Section,
  target_market: Section,
  value_proposition: Section,
  brand_positioning: Section,
  pricing: Section,
  competitors: z.object({ summary: z.string(), items: z.array(Competitor) }),
  marketing_presence: Section,
  strengths: Section,
  weaknesses: Section,
  further_research: z.array(z.string()).describe("Specific open questions the business should research or confirm"),
  sources: z.array(z.object({ title: z.string(), url: z.string() })),
});

export type Analysis = z.infer<typeof AnalysisSchema>;
export type AnalysisSection = z.infer<typeof Section>;

export const SECTION_LABELS: [keyof Analysis, string][] = [
  ["business_overview", "1. Business overview"],
  ["products_and_services", "2. Products and services"],
  ["target_market", "3. Target market"],
  ["value_proposition", "4. Value proposition"],
  ["brand_positioning", "5. Brand positioning"],
  ["pricing", "6. Pricing"],
  ["competitors", "7. Competitor analysis"],
  ["marketing_presence", "8. Current marketing presence"],
  ["strengths", "9a. Strengths"],
  ["weaknesses", "9b. Weaknesses"],
  ["further_research", "10. Areas requiring further research"],
];

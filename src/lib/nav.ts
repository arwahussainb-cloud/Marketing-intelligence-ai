export type NavItem = {
  href: string;
  label: string;
  short: string;
  description: string;
  phase: number;
  status: "ready" | "partial" | "planned";
};

// Single source of truth for navigation. "status" tells the UI whether a
// section works today, so nothing pretends to work before it does.
export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Dashboard", short: "Home", description: "Overview of your projects and activity.", phase: 1, status: "ready" },
  { href: "/analyzer", label: "Business Analyzer", short: "Analyze", description: "Enter a business and get an evidence-labelled AI analysis.", phase: 2, status: "partial" },
  { href: "/icp", label: "Ideal Customer Profile", short: "ICP", description: "Evidence-based customer segments with validation steps.", phase: 2, status: "planned" },
  { href: "/opportunities", label: "Marketing Opportunities", short: "Ideas", description: "Ranked growth opportunities by impact, effort, cost and confidence.", phase: 2, status: "planned" },
  { href: "/discovery", label: "Customer Discovery", short: "Discover", description: "Organise real, publicly listed prospects into lists, each with its source.", phase: 3, status: "partial" },
  { href: "/outreach", label: "Outreach Generator", short: "Outreach", description: "Personalised messages you review and send yourself.", phase: 3, status: "planned" },
  { href: "/strategy", label: "Strategy Builder", short: "Strategy", description: "A business-specific marketing plan with budget and timeline.", phase: 3, status: "planned" },
  { href: "/projects", label: "Saved Projects", short: "Projects", description: "Every business project and its research history.", phase: 1, status: "ready" },
  { href: "/account", label: "Account & Billing", short: "Account", description: "Your plan, usage and billing.", phase: 4, status: "partial" },
];

export const MOBILE_TABS = ["/", "/analyzer", "/projects", "/account"];

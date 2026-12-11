import ComingSoon from "@/components/ComingSoon";

export default function Page() {
  return <ComingSoon href="/account" outputs={["Login and password recovery", "Plans: Free, Starter ₹499, Professional ₹1,499, Agency ₹3,999", "Usage limits and statistics", "Billing history and payment status", "Upgrade, downgrade and cancel"]} />;
}

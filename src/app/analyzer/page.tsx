import PageHeader from "@/components/PageHeader";
import ProjectForm from "./ProjectForm";

export default function Analyzer() {
  return (
    <>
      <PageHeader title="Business Analyzer" subtitle="Add a business once. Every module will reuse these details." />
      <div className="mb-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
        <strong>Beta:</strong> saving business projects works now. The AI analysis itself is built in Phase 2.
      </div>
      <ProjectForm />
    </>
  );
}

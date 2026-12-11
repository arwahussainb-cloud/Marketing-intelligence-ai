import PageHeader from "@/components/PageHeader";
import ProjectForm from "./ProjectForm";

export default function Analyzer() {
  return (
    <>
      <PageHeader title="Business Analyzer" subtitle="Add a business once. Every module will reuse these details." />
      <div className="mb-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
        <strong>Beta:</strong> save a business, then open it and tap “Run AI analysis”. The AI reads public information only and labels every finding as verified or an assumption.
      </div>
      <ProjectForm />
    </>
  );
}

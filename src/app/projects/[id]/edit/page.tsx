import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectForm from "@/app/analyzer/ProjectForm";
import PageHeader from "@/components/PageHeader";
import { getProject } from "@/lib/projects";

export default async function EditProjectPage({ params }: PageProps<"/projects/[id]/edit">) {
  const { id } = await params;
  const project = await getProject(id);
  if (!project) notFound();
  return (
    <>
      <Link href={`/projects/${project.id}`} className="text-sm text-zinc-500 underline">← Back to project</Link>
      <div className="mt-3"><PageHeader title="Edit project" subtitle={project.name} /></div>
      <ProjectForm project={project} />
    </>
  );
}

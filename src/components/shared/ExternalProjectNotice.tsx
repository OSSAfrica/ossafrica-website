import type { ProjectAttributes } from "@/lib/projects";

export function ExternalProjectNotice(
  {
    project,
  }: {
    project: ProjectAttributes;
  }) {
  if (!project.is_external) {
    return null;
  }

  return (
    <a
      href={project.github_url}
      target="_blank"
      rel="noopener noreferrer"
      className="border border-primary/40 bg-primary-soft p-4 type-body text-text-primary hover:border-primary transition-colors block"
    >
      This is an external project that OSSAfrica contributes to - it is
      maintained outside of the{" "}
      <span className="text-primary-strong underline underline-offset-2">
				OSSAfrica GitHub organization
			</span>
      .
    </a>
  );
}

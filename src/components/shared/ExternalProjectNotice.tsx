import { ExternalLink } from "lucide-react";
import type { ProjectAttributes } from "@/lib/projects";

export function ExternalBadge({ size = 12 }: { size?: number }) {
  return (
    <span
      className="font-ibm-plex-mono font-semibold uppercase tracking-wide bg-[#FFF5F0] text-[#D47E53] px-2 py-0.5 inline-flex items-center gap-1">
			<ExternalLink size={size}/>
			External
		</span>
  );
}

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
      className="border border-[#D47E53]/40 bg-[#FFF5F0] p-4 font-inter text-sm
			text-text-primary leading-relaxed hover:border-[#D47E53] transition-colors block"
    >
      This is an external project that OSSAfrica contributes to - it is
      maintained outside of the{" "}
      <span className="text-primary underline underline-offset-2">
				OSSAfrica GitHub organization
			</span>
      .
    </a>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { GitFork, Settings, Star } from "lucide-react";

import Container from "@/components/primitives/Container";
import PageHeader from "@/components/shared/PageHeader";
import { useProjects } from "@/hooks/useProjects";

export const Route = createFileRoute("/projects/")({
  component: ProjectsPage,
});

const STATUS_LABELS: Record<string, string> = {
  active: "Active",
  seeking_contributors: "Seeking Contributors",
  completed: "Completed",
  archived: "Archived",
};

const STATUS_STYLES: Record<string, string> = {
  active: "bg-green-100 text-green-700",
  seeking_contributors: "bg-yellow-100 text-yellow-700",
  completed: "bg-blue-100 text-blue-700",
  archived: "bg-gray-100 text-gray-600",
};

function ProjectsPage() {
  const { data, isLoading } = useProjects();
  const projects = data?.data ?? [];

  return (
    <div>
      <PageHeader
        className="md:px-6 lg:px-12"
        title={
          <>
						<span className="bg-dirt-color text-white px-3 py-1 inline-block mr-3">
							Open Source
						</span>
            <span className="text-dirt-color">Projects</span>
          </>
        }
      />

      <section className="py-16 md:py-24 md:px-6 lg:px-12">
        <Container>
          <p className="font-inter text-lg text-text-primary mb-12 max-w-2xl">
            Open source projects our community is actively building.
          </p>

          {isLoading ? (
            <div className="flex flex-wrap gap-6">
              {["a", "b", "c", "d", "e", "f"].map((k) => (
                <div
                  key={k}
                  className="bg-white border border-[#E5E5E5] p-8 h-64 animate-pulse flex-1 min-w-70"
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-6">
              {projects.map((project) => {
                const a = project.attributes;
                const imageUrl = a.logo || a.github_avatar_url || null;
                return (
                  <Link
                    key={project.id}
                    to="/projects/$slug"
                    params={{ slug: project.id }}
                    className="group bg-white border border-[#E5E5E5] p-8 flex flex-col gap-6 flex-1 min-w-70 hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <div className="bg-[#FFF5F0] p-3">
                        {imageUrl ? (
                          <img
                            src={imageUrl}
                            alt={a.title}
                            className="w-7 h-7 object-contain"
                          />
                        ) : (
                          <Settings className="text-[#D47E53]" size={28}/>
                        )}
                      </div>
                      <span
                        className={`font-ibm-plex-mono text-xs px-3 py-1 font-semibold ${STATUS_STYLES[a.status] ?? ""}`}
                      >
												{STATUS_LABELS[a.status] ?? a.status}
											</span>
                    </div>

                    <div className="flex flex-col gap-3 flex-1">
                      <h3
                        className="font-ibm-plex-mono text-xl font-bold text-dirt-color group-hover:text-primary transition-colors">
                        {a.title}
                      </h3>
                      <p className="font-inter text-sm text-[#666666] leading-relaxed">
                        {a.description}
                      </p>
                    </div>

                    <div
                      className="flex items-center gap-4 text-[#666666] font-ibm-plex-mono text-sm">
											<span className="flex items-center gap-1.5">
												<Star size={16}/>
                        {a.github_stars.toLocaleString()}
											</span>
                      <span className="flex items-center gap-1.5">
												<GitFork size={16}/>
                        {a.github_forks.toLocaleString()}
											</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      {a.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-[#FFF5F0] text-[#D47E53] px-3 py-1 font-ibm-plex-mono text-xs"
                        >
													{tag}
												</span>
                      ))}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}

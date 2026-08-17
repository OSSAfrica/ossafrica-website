import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, GitFork, Settings, Star } from "lucide-react";
import * as React from "react";
import Container from "@/components/primitives/Container";
import OSSButton from "@/components/primitives/OSSButton";
import { Button } from "@/components/ui/button";
import { type ProjectResource, useProjects } from "@/hooks/useProjects";

function ProjectCard({ project }: { project: ProjectResource }) {
  const {
    title,
    description,
    tags,
    logo,
    github_avatar_url,
    github_stars,
    github_forks,
  } = project.attributes;
  const imageUrl = logo || github_avatar_url || null;

  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.id }}
      className="block h-full group/card"
    >
      <div className="bg-white border border-[#E5E5E5] p-8 h-full flex flex-col gap-6 transition-shadow duration-300 hover:shadow-xl">
        <div className="bg-[#FFF5F0] p-3 w-fit">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={title}
              className="w-8 h-8 object-contain"
            />
          ) : (
            <Settings className="text-[#D47E53]" size={32} />
          )}
        </div>
        <div className="space-y-4">
          <h3 className="font-ibm-plex-mono text-xl md:text-2xl font-bold text-dirt-color group-hover/card:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-[#666666] font-inter text-base leading-relaxed">
            {description}
          </p>
        </div>
        <div className="mt-auto space-y-4">
          <div className="flex items-center gap-4 text-sm text-[#888888] font-inter">
            <span className="flex items-center gap-1">
              <Star size={14} />
              {github_stars.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <GitFork size={14} />
              {github_forks.toLocaleString()}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="bg-[#FFF5F0] text-[#D47E53] px-3 py-1 font-ibm-plex-mono text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function Projects() {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const { data, isLoading } = useProjects();
  const projects = (data?.data ?? []).slice(0, 4);

  const scroll = (direction: "prev" | "next") => {
    if (!scrollRef.current) return;
    const card = scrollRef.current.querySelector<HTMLElement>("[data-card]");
    if (!card) return;
    const amount = card.offsetWidth + 24;
    scrollRef.current.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <div
      className="bg-background shadow-2xl relative z-10 py-12 md:py-16 pb-20 md:pb-32 overflow-hidden md:px-6 lg:px-12">
      {/* Diagonal Background Decoration */}
      <div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-ring/15 blur-[120px] -rotate-12 rounded-full"/>
      </div>

      <Container>
        <h2
          className="font-ibm-plex-mono text-4xl md:text-5xl lg:text-6xl font-medium leading-tight text-dirt-color mt-12 md:mt-20">
					<span className="bg-dirt-color text-white px-3 py-1 inline-block mt-2">
						Open Source
					</span>{" "}
          Projects
        </h2>
        <div
          className="flex flex-col gap-2 items-start justify-between md:flex-row lg:items-center mt-5">
          <p className="text-text-primary font-inter text-lg lg:text-xl md:max-w-[60%]">
            Some ongoing open source project our community is actively working
            on.
          </p>
          <OSSButton
            to="/projects"
            className="text-white bg-primary border-primary border px-4 py-2"
          >
            See More
          </OSSButton>
        </div>
        <div className="flex justify-end mt-10 gap-2 mb-20">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Previous project"
            className="bg-primary text-white rounded-none cursor-pointer"
            onClick={() => scroll("prev")}
          >
            <ArrowLeft/>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Next project"
            className="bg-primary text-white rounded-none cursor-pointer"
            onClick={() => scroll("next")}
          >
            <ArrowRight/>
          </Button>
        </div>
      </Container>

      {/* Edge-to-Edge Scrollable Projects */}
      <div className="w-full mt-10 pl-6">
        {isLoading ? (
          <div className="flex gap-6">
            {["a", "b", "c"].map((k) => (
              <div
                key={k}
                className="w-[85%] md:w-[420px] shrink-0 bg-white border border-[#E5E5E5] p-8 h-64 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide -ml-6 pl-6 pr-6"
          >
            {projects.map((project) => (
              <div
                key={project.id}
                data-card
                className="w-[85%] md:w-[420px] shrink-0 snap-start"
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  ExternalLink,
  GitFork,
  Globe,
  Scale,
  Settings,
  Star,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Container from "@/components/primitives/Container";
import OSSButton from "@/components/primitives/OSSButton";
import ErrorPage from "@/components/shared/ErrorPage";
import PageHeader from "@/components/shared/PageHeader";
import { useProject } from "@/hooks/useProjects";
import { highlightCodeBlock, highlightCss } from "@/lib/highlight";

export const Route = createFileRoute("/projects/$slug")({
  component: ProjectDetail,
  errorComponent: ErrorPage,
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

const LANG_COLORS = [
  "#3178c6",
  "#f1e05a",
  "#3572a5",
  "#e34c26",
  "#563d7c",
  "#00add8",
  "#b07219",
  "#dea584",
  "#89e051",
  "#438eff",
];

function toRawImageUrl(
  owner: string,
  repo: string,
  defaultBranch: string,
  src: string,
): string {
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) {
    return src;
  }
  const clean = src.startsWith("/") ? src.slice(1) : src;
  return `https://raw.githubusercontent.com/${owner}/${repo}/${defaultBranch}/${clean}`;
}

function resolveGithubLink(
  owner: string,
  repo: string,
  defaultBranch: string,
  href: string,
): string {
  if (!href || /^(https?:)?\/\//.test(href) || href.startsWith("data:") || href.startsWith("#")) {
    return href;
  }
  const clean = href.startsWith("./") ? href.slice(2) : href.startsWith("/") ? href.slice(1) : href;
  return `https://github.com/${owner}/${repo}/blob/${defaultBranch}/${clean}`;
}

function readmeComponents(owner: string, repo: string, defaultBranch: string) {
  return {
    h1: ({ children }: { children?: ReactNode }) => (
      <h1 className="font-ibm-plex-mono text-2xl md:text-3xl font-bold text-dirt-color mt-10 mb-4">
        {children}
      </h1>
    ),
    h2: ({ children }: { children?: ReactNode }) => (
      <h2
        className="font-ibm-plex-mono text-xl md:text-2xl font-semibold text-dirt-color mt-12 mb-4 pb-3 border-b-2 border-[#E5E5E5]">
        {children}
      </h2>
    ),
    h3: ({ children }: { children?: ReactNode }) => (
      <h3 className="font-ibm-plex-mono text-base font-semibold text-dirt-color mt-8 mb-3">
        {children}
      </h3>
    ),
    h4: ({ children }: { children?: ReactNode }) => (
      <h4
        className="font-ibm-plex-mono text-sm font-semibold text-[#666] uppercase tracking-wide mt-6 mb-2">
        {children}
      </h4>
    ),
    p: ({ children }: { children?: ReactNode }) => (
      <p className="font-inter text-[15px] text-text-primary leading-[1.8] mb-5">
        {children}
      </p>
    ),
    ul: ({ children }: { children?: ReactNode }) => (
      <ul className="mb-5 space-y-2">{children}</ul>
    ),
    ol: ({ children }: { children?: ReactNode }) => (
      <ol
        className="mb-5 space-y-2 list-decimal pl-5 font-inter text-[15px] text-text-primary leading-[1.8]">
        {children}
      </ol>
    ),
    li: ({ children }: { children?: ReactNode }) => (
      <li className="font-inter text-[15px] text-text-primary leading-[1.8] flex gap-3 items-start">
        <span className="text-primary shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-primary block"/>
        <span>{children}</span>
      </li>
    ),
    a: ({ href, children }: { href?: string; children?: ReactNode }) => (
      <a
        href={href ? resolveGithubLink(owner, repo, defaultBranch, href) : href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary underline underline-offset-2 hover:text-dirt-color transition-colors"
      >
        {children}
      </a>
    ),
    blockquote: ({ children }: { children?: ReactNode }) => (
      <blockquote
        className="border-l-4 border-primary bg-primary/5 pl-5 pr-4 py-4 my-6 font-inter text-[15px] text-text-primary italic">
        {children}
      </blockquote>
    ),
    code: ({
             className,
             children,
           }: {
      className?: string;
      children?: ReactNode;
    }) => {
      const lang = className?.replace(/^language-/, "");
      const code = String(children ?? "");
      const highlighted = lang ? highlightCodeBlock(code, lang) : null;
      if (highlighted) {
        // biome-ignore lint/security/noDangerouslySetInnerHtml: TanStack Highlight escapes source code
        return <div dangerouslySetInnerHTML={{ __html: highlighted }}/>;
      }
      if (lang || code.includes("\n")) {
        return (
          <pre
            className="bg-[#1a1a1a] text-[#e8e2d8] p-5 my-6 overflow-x-auto rounded-sm font-ibm-plex-mono text-sm leading-relaxed whitespace-pre">
						<code>{children}</code>
					</pre>
        );
      }
      return (
        <code
          className="bg-[#FFF5F0] text-[#D47E53] px-1.5 py-0.5 font-ibm-plex-mono text-sm wrap-break-word">
          {children}
        </code>
      );
    },
    pre: ({ children }: { children?: ReactNode }) => <>{children}</>,
    table: ({ children }: { children?: ReactNode }) => (
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse font-inter text-sm text-text-primary">
          {children}
        </table>
      </div>
    ),
    th: ({ children }: { children?: ReactNode }) => (
      <th className="text-left font-ibm-plex-mono font-semibold text-dirt-color py-2 pr-4">
        {children}
      </th>
    ),
    td: ({ children }: { children?: ReactNode }) => (
      <td className="py-2 pr-4 border-t border-[#E5E5E5] align-top">
        {children}
      </td>
    ),
    hr: () => <hr className="border-[#E5E5E5] my-10"/>,
    strong: ({ children }: { children?: ReactNode }) => (
      <strong className="font-semibold text-dirt-color">{children}</strong>
    ),
    em: ({ children }: { children?: ReactNode }) => (
      <em className="italic">{children}</em>
    ),
    del: ({ children }: { children?: ReactNode }) => (
      <del className="opacity-60">{children}</del>
    ),
    input: ({ type, checked }: { type?: string; checked?: boolean }) =>
      type === "checkbox" ? (
        <input
          type="checkbox"
          checked={checked}
          disabled
          className="accent-primary shrink-0 mr-2 mt-1"
        />
      ) : (
        <input disabled/>
      ),
    img: ({ src, alt }: { src?: string; alt?: string }) => (
      <img
        src={src ? toRawImageUrl(owner, repo, defaultBranch, src) : src}
        alt={alt ?? ""}
        className="inline-block max-w-full h-auto align-middle my-2 mr-2 border border-[#E5E5E5]"
      />
    ),
  };
}

function ProjectDetail() {
  const { slug } = Route.useParams();
  const { data, isLoading, isError } = useProject(slug);

  if (isLoading) {
    return (
      <div>
        <div className="h-48 bg-[#1a1a1a] animate-pulse md:px-6 lg:px-12"/>
        <section className="py-16 md:py-24 md:px-6 lg:px-12">
          <Container>
            <div className="space-y-6 animate-pulse">
              <div className="h-4 w-32 bg-gray-200 rounded"/>
              <div className="h-8 w-64 bg-gray-200 rounded"/>
              <div className="h-32 bg-gray-200 rounded"/>
            </div>
          </Container>
        </section>
      </div>
    );
  }

  if (isError || !data) {
    throw notFound();
  }

  const project = data.data;
  const a = project.attributes;

  const [owner, repo] = project.id.split("/");

  const imageUrl = a.logo || a.github_avatar_url || null;

  const pushedDate = a.last_pushed_at
    ? new Date(a.last_pushed_at).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
    : null;

  return (
    <div>
      <PageHeader className="md:px-6 lg:px-12"
                  title={<span className="text-dirt-color">{a.title}</span>}/>

      <section className="py-16 md:py-24 md:px-6 lg:px-12">
        <Container>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-ibm-plex-mono text-sm text-primary mb-12 hover:underline"
          >
            <ArrowLeft size={16}/>
            Back to Projects
          </Link>

          <div className="flex flex-col lg:flex-row gap-16">
            {/* Main content */}
            <div className="flex-1 flex flex-col gap-8">
              <div className="flex items-center gap-3">
                <div className="bg-[#FFF5F0] p-3">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={a.title}
                      className="w-8 h-8 object-contain"
                    />
                  ) : (
                    <Settings className="text-[#D47E53]" size={32}/>
                  )}
                </div>
                <span
                  className={`font-ibm-plex-mono text-sm px-3 py-1 font-semibold ${STATUS_STYLES[a.status] ?? ""}`}
                >
									{STATUS_LABELS[a.status] ?? a.status}
								</span>
              </div>

              <div>
                <h2
                  className="font-ibm-plex-mono text-3xl md:text-4xl font-bold text-dirt-color mb-4">
                  About This Project
                </h2>
                <p className="font-inter text-lg text-text-primary leading-relaxed">
                  {a.long_description || a.description}
                </p>
              </div>

              {a.readme && (
                <div className="mt-4">
                  <style>{highlightCss}</style>
                  <h2
                    className="font-ibm-plex-mono text-3xl md:text-4xl font-bold text-dirt-color mb-6">
                    README
                  </h2>
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={readmeComponents(owner, repo, a.default_branch)}
                  >
                    {a.readme}
                  </ReactMarkdown>
                </div>
              )}

              {a.tags.length > 0 && (
                <div>
                  <h3 className="font-ibm-plex-mono text-lg font-semibold text-dirt-color mb-3">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {a.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#FFF5F0] text-[#D47E53] px-4 py-2 font-ibm-plex-mono text-sm"
                      >
												{tag}
											</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:w-80 flex flex-col gap-6">
              <div className="bg-secondary text-white p-8 flex flex-col gap-6">
                <h3 className="font-ibm-plex-mono text-lg font-bold tracking-widest uppercase">
                  Project Stats
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Star size={16} className="opacity-70 shrink-0"/>
                    <div>
                      <p className="font-ibm-plex-mono text-xl font-bold">
                        {a.github_stars.toLocaleString()}
                      </p>
                      <p className="font-inter text-xs opacity-70">Stars</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <GitFork size={16} className="opacity-70 shrink-0"/>
                    <div>
                      <p className="font-ibm-plex-mono text-xl font-bold">
                        {a.github_forks.toLocaleString()}
                      </p>
                      <p className="font-inter text-xs opacity-70">Forks</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} className="opacity-70 shrink-0"/>
                    <div>
                      <p className="font-ibm-plex-mono text-xl font-bold">
                        {a.contributors_count.toLocaleString()}
                      </p>
                      <p className="font-inter text-xs opacity-70">
                        Contributors
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertCircle size={16} className="opacity-70 shrink-0"/>
                    <div>
                      <p className="font-ibm-plex-mono text-xl font-bold">
                        {a.open_issues_count.toLocaleString()}
                      </p>
                      <p className="font-inter text-xs opacity-70">
                        Open Issues
                      </p>
                    </div>
                  </div>
                </div>

                {a.license && (
                  <div className="flex items-center gap-2 opacity-80">
                    <Scale size={14} className="shrink-0"/>
                    <span className="font-ibm-plex-mono text-xs">
											{a.license}
										</span>
                  </div>
                )}

                {pushedDate && (
                  <p className="font-inter text-xs opacity-60">
                    Last pushed {pushedDate}
                  </p>
                )}

                <OSSButton
                  href={a.github_url}
                  icon={false}
                  className="bg-white text-dirt-color px-5 py-3 hover:bg-primary hover:text-white justify-center gap-2"
                >
                  <ExternalLink size={16}/>
                  View Repository
                </OSSButton>

                {a.homepage_url && (
                  <OSSButton
                    href={a.homepage_url}
                    icon={false}
                    className="border border-white/40 text-white px-5 py-3 hover:bg-white/10 justify-center gap-2"
                  >
                    <Globe size={16}/>
                    Visit Homepage
                  </OSSButton>
                )}
              </div>

              {a.language_breakdown.length > 0 && (
                <div className="border border-[#E5E5E5] p-8">
                  <h3
                    className="font-ibm-plex-mono text-base font-bold text-dirt-color mb-5 tracking-widest uppercase">
                    Languages
                  </h3>
                  <div className="flex h-3 w-full overflow-hidden rounded-sm mb-4">
                    {a.language_breakdown.map((lang, i) => (
                      <div
                        key={lang.name}
                        style={{
                          width: `${lang.percentage}%`,
                          backgroundColor: LANG_COLORS[i % LANG_COLORS.length],
                        }}
                        title={`${lang.name} ${lang.percentage}%`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-col gap-2">
                    {a.language_breakdown.map((lang, i) => (
                      <span
                        key={lang.name}
                        className="flex items-center gap-1.5 font-ibm-plex-mono text-xs text-[#666666]"
                      >
												<span
                          className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
                          style={{
                            backgroundColor:
                              LANG_COLORS[i % LANG_COLORS.length],
                          }}
                        />
                        {lang.name}
                        <span className="opacity-70 ml-auto">
													{lang.percentage}%
												</span>
											</span>
                    ))}
                  </div>
                </div>
              )}

              {a.contributors.length > 0 && (
                <div className="border border-[#E5E5E5] p-8">
                  <h3
                    className="font-ibm-plex-mono text-base font-bold text-dirt-color mb-5 tracking-widest uppercase">
                    Contributors
                  </h3>
                  <ul className="flex flex-col gap-4">
                    {a.contributors.map((c) => (
                      <li key={c.login}>
                        <a
                          href={c.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 group"
                        >
                          <img
                            src={c.avatar_url}
                            alt={c.login}
                            className="w-10 h-10 rounded-full object-cover border border-[#E5E5E5]"
                          />
                          <div className="flex-1 min-w-0">
                            <p
                              className="font-ibm-plex-mono text-sm font-semibold text-dirt-color group-hover:text-primary transition-colors truncate">
                              {c.login}
                            </p>
                            <p className="font-inter text-xs text-[#666666]">
                              {c.contributions.toLocaleString()} contributions
                            </p>
                          </div>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border border-[#E5E5E5] p-8">
                <h3
                  className="font-ibm-plex-mono text-base font-bold text-dirt-color mb-4 tracking-widest uppercase">
                  Want to Contribute?
                </h3>
                <p className="font-inter text-sm text-text-primary leading-relaxed mb-5">
                  Check the contribution guidance in the repository and help
                  build open source solutions for Africa.
                </p>
                <OSSButton
                  href={a.github_url}
                  className="text-primary border border-primary px-4 py-2 hover:bg-primary hover:text-white text-sm"
                >
                  Contribution Guide
                </OSSButton>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Container from "@/components/primitives/Container";
import PageHeader from "@/components/shared/PageHeader";

export const Route = createFileRoute("/code-of-conduct/")({
  component: CodeOfConductPage,
});

const RAW_URL =
  "https://raw.githubusercontent.com/OSSAfrica/Governance/main/docs/code-of-conduct.md";
const GITHUB_URL =
  "https://github.com/OSSAfrica/Governance/blob/main/docs/code-of-conduct.md";

function useCodeOfConduct() {
  return useQuery({
    queryKey: ["code-of-conduct"],
    queryFn: async () => {
      const res = await fetch(RAW_URL);
      if (!res.ok) throw new Error("Failed to fetch");
      return res.text();
    },
    staleTime: 60 * 60 * 1000,
  });
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function trimMarkdown(markdown: string) {
  const cutoff = markdown.indexOf("\n## Version History");
  return cutoff !== -1 ? markdown.slice(0, cutoff).trimEnd() : markdown;
}

function extractH2s(markdown: string) {
  return trimMarkdown(markdown)
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => line.replace("## ", "").trim());
}

function TableOfContents({ sections }: { sections: string[] }) {
  return (
    <nav className="hidden lg:block w-64 shrink-0 sticky top-24 self-start">
      <div>
        <p
          className="font-ibm-plex-mono text-xs font-semibold text-[#999] uppercase tracking-widest mb-4">
          On this page
        </p>
        <ul className="space-y-1">
          {sections.map((section) => (
            <li key={section}>
              <a
                href={`#${slugify(section)}`}
                className="block font-inter text-sm text-[#666] hover:text-primary transition-colors duration-150 py-1 border-l-2 border-transparent hover:border-primary pl-3"
              >
                {section}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 pt-6 border-t border-[#E5E5E5]">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-inter text-xs text-primary hover:text-dirt-color transition-colors duration-150"
          >
            <ExternalLink size={12}/>
            View on GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}

function CodeOfConductPage() {
  const { data: markdown, isLoading, isError } = useCodeOfConduct();
  const sections = markdown ? extractH2s(markdown) : [];

  return (
    <div>
      <PageHeader
        className="md:px-6 lg:px-12"
        title={
          <>
            <span className="text-dirt-color">Code of </span>
            <span className="bg-dirt-color text-white px-3 py-1 inline-block mt-2">
							Conduct
						</span>
          </>
        }
      />

      <section className="py-16 md:py-24 md:px-6 lg:px-12">
        <Container>
          {/* Mobile GitHub link */}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="lg:hidden inline-flex items-center gap-2 font-inter text-sm text-primary border border-primary px-4 py-2 hover:bg-primary hover:text-white transition-colors duration-200 mb-10"
          >
            <ExternalLink size={14}/>
            View on GitHub
          </a>

          <div className="flex gap-16">
            {/* Sidebar TOC */}
            {sections.length > 0 && <TableOfContents sections={sections}/>}

            {/* Main content */}
            <div className="flex-1 min-w-0">
              {/* Loading */}
              {isLoading && (
                <div className="space-y-4 animate-pulse">
                  {[90, 70, 100, 60, 80, 75, 85, 55, 91, 65].map((w) => (
                    <div
                      key={w}
                      className="h-4 bg-[#E5E5E5] rounded"
                      style={{ width: `${w}%` }}
                    />
                  ))}
                </div>
              )}

              {/* Error */}
              {isError && (
                <div className="border border-[#E5E5E5] p-8">
                  <p className="font-inter text-[#666] mb-4">
                    Unable to load the Code of Conduct right now.
                  </p>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-inter text-sm text-primary underline"
                  >
                    <ExternalLink size={14}/>
                    Read it on GitHub
                  </a>
                </div>
              )}

              {/* Content */}
              {markdown && (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    // Skip the h1 - PageHeader already shows it
                    h1: () => null,
                    h2: ({ children }) => {
                      const id = slugify(String(children));
                      return (
                        <h2
                          id={id}
                          className="font-ibm-plex-mono text-xl md:text-2xl font-semibold text-dirt-color mt-14 mb-5 pb-3 border-b-2 border-[#E5E5E5] first:mt-0 scroll-mt-28"
                        >
                          {children}
                        </h2>
                      );
                    },
                    h3: ({ children }) => {
                      const id = slugify(String(children));
                      return (
                        <h3
                          id={id}
                          className="font-ibm-plex-mono text-base font-semibold text-dirt-color mt-8 mb-3 scroll-mt-28"
                        >
                          {children}
                        </h3>
                      );
                    },
                    h4: ({ children }) => (
                      <h4
                        className="font-ibm-plex-mono text-sm font-semibold text-[#666] uppercase tracking-wide mt-6 mb-2">
                        {children}
                      </h4>
                    ),
                    p: ({ children }) => (
                      <p className="font-inter text-[15px] text-text-primary leading-[1.8] mb-5">
                        {children}
                      </p>
                    ),
                    ul: ({ children }) => (
                      <ul className="mb-5 space-y-2">{children}</ul>
                    ),
                    ol: ({ children }) => (
                      <ol
                        className="mb-5 space-y-2 list-decimal pl-5 font-inter text-[15px] text-text-primary leading-[1.8]">
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => (
                      <li
                        className="font-inter text-[15px] text-text-primary leading-[1.8] flex gap-3 items-start">
                        <span
                          className="text-primary shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-primary block"/>
                        <span>{children}</span>
                      </li>
                    ),
                    a: ({ href, children }) => (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary underline underline-offset-2 hover:text-dirt-color transition-colors"
                      >
                        {children}
                      </a>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote
                        className="border-l-4 border-primary bg-primary/5 pl-5 pr-4 py-4 my-6 font-inter text-[15px] text-text-primary italic">
                        {children}
                      </blockquote>
                    ),
                    code: ({ children }) => (
                      <code
                        className="bg-[#FFF5F0] text-[#D47E53] px-1.5 py-0.5 font-ibm-plex-mono text-sm">
                        {children}
                      </code>
                    ),
                    hr: () => <hr className="border-[#E5E5E5] my-10"/>,
                    strong: ({ children }) => (
                      <strong className="font-semibold text-dirt-color">
                        {children}
                      </strong>
                    ),
                  }}
                >
                  {trimMarkdown(markdown)}
                </ReactMarkdown>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

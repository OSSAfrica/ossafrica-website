import { lazy, type ReactNode, Suspense, useMemo } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import { highlightCodeBlock, highlightCss } from "@/lib/highlight";

const MermaidDiagram = lazy(() => import("./MermaidDiagram"));
const readmeSchema = {
	...defaultSchema,
	attributes: { ...defaultSchema.attributes, details: ["open"] },
};

interface ReadmeNode {
	type: string;
	tagName?: string;
	value?: string;
	children?: ReadmeNode[];
}

/** Shows em dashes in a README's text as hyphens. Code stays as written. */
function plainDashes() {
	return function visit(node: ReadmeNode) {
		if (node.tagName === "code" || node.tagName === "pre") return;
		if (node.type === "text" && node.value) {
			node.value = node.value.replace(/[ \t]*—[ \t]*/g, " - ");
		}
		node.children?.forEach(visit);
	};
}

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
	if (
		/^(https?:)?\/\//.test(href) ||
		href.startsWith("mailto:") ||
		href.startsWith("#")
	) {
		return href;
	}
	const clean = href.startsWith("/") ? href.slice(1) : href;
	return `https://github.com/${owner}/${repo}/blob/${defaultBranch}/${clean}`;
}

function readmeComponents(owner: string, repo: string, defaultBranch: string) {
	return {
		h1: ({ children }: { children?: ReactNode }) => (
			<h1 className="type-subheading font-bold text-dirt-color mt-10 mb-4">
				{children}
			</h1>
		),
		h2: ({ children }: { children?: ReactNode }) => (
			<h2 className="type-subheading text-dirt-color mt-12 mb-4 pb-3 border-b-2 border-border">
				{children}
			</h2>
		),
		h3: ({ children }: { children?: ReactNode }) => (
			<h3 className="type-card text-dirt-color mt-8 mb-3">{children}</h3>
		),
		h4: ({ children }: { children?: ReactNode }) => (
			<h4 className="font-ibm-plex-mono text-base font-semibold text-dirt-color mt-6 mb-2">
				{children}
			</h4>
		),
		p: ({ children }: { children?: ReactNode }) => (
			<p className="font-inter text-base text-text-primary leading-relaxed mb-5">
				{children}
			</p>
		),
		ul: ({ children }: { children?: ReactNode }) => (
			<ul className="mb-5 space-y-2">{children}</ul>
		),
		ol: ({ children }: { children?: ReactNode }) => (
			<ol className="mb-5 space-y-2 list-decimal pl-5 font-inter text-base text-text-primary leading-relaxed">
				{children}
			</ol>
		),
		li: ({ children }: { children?: ReactNode }) => (
			<li className="font-inter text-base text-text-primary leading-relaxed flex gap-3 items-start">
				<span className="shrink-0 mt-2.5 w-1.5 h-1.5 rounded-full bg-primary block" />
				<span className="min-w-0">{children}</span>
			</li>
		),
		a: ({ href, children }: { href?: string; children?: ReactNode }) => (
			<a
				href={href ? resolveGithubLink(owner, repo, defaultBranch, href) : href}
				target="_blank"
				rel="noopener noreferrer"
				className="text-primary-strong underline underline-offset-2 hover:text-dirt-color transition-colors"
			>
				{children}
			</a>
		),
		blockquote: ({ children }: { children?: ReactNode }) => (
			<blockquote className="border-l-4 border-primary bg-primary/5 pl-5 pr-4 py-4 my-6 font-inter text-base text-text-primary italic">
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
			if (lang === "mermaid") {
				return (
					<Suspense fallback={<p role="status">Loading diagram…</p>}>
						<MermaidDiagram code={code} />
					</Suspense>
				);
			}
			const highlighted = lang ? highlightCodeBlock(code, lang) : null;
			if (highlighted) {
				return (
					<div
						className="min-w-0 max-w-full my-6 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:p-5"
						// biome-ignore lint/security/noDangerouslySetInnerHtml: TanStack Highlight escapes source code
						dangerouslySetInnerHTML={{ __html: highlighted }}
					/>
				);
			}
			if (lang || code.includes("\n")) {
				return (
					<pre className="bg-code-background text-code-foreground p-5 my-6 overflow-x-auto font-ibm-plex-mono text-sm leading-relaxed whitespace-pre">
						<code>{children}</code>
					</pre>
				);
			}
			return (
				<code className="bg-primary-soft text-primary-strong px-1.5 py-0.5 font-ibm-plex-mono text-sm wrap-break-word">
					{children}
				</code>
			);
		},
		pre: ({ children }: { children?: ReactNode }) => <>{children}</>,
		table: ({ children }: { children?: ReactNode }) => (
			<div className="max-w-full overflow-x-auto my-6">
				<table className="w-full min-w-md border-collapse wrap-normal font-inter text-sm text-text-primary">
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
			<td className="py-2 pr-4 border-t border-border align-top">{children}</td>
		),
		details: ({ children, open }: { children?: ReactNode; open?: boolean }) => (
			<details
				open={open}
				className="my-6 min-w-0 rounded-sm border border-border px-4 pb-1 open:pb-4"
			>
				{children}
			</details>
		),
		summary: ({ children }: { children?: ReactNode }) => (
			<summary className="cursor-pointer py-4 font-ibm-plex-mono font-semibold text-dirt-color focus-visible:outline-2 focus-visible:outline-primary">
				{children}
			</summary>
		),
		hr: () => <hr className="border-border my-10" />,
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
				<input disabled />
			),
		img: ({ src, alt }: { src?: string; alt?: string }) => (
			<img
				src={src ? toRawImageUrl(owner, repo, defaultBranch, src) : src}
				alt={alt ?? ""}
				loading="lazy"
				className="inline-block max-w-full h-auto align-middle my-2 border border-border"
			/>
		),
	};
}

export default function ProjectReadme({
	owner,
	repo,
	defaultBranch,
	markdown,
}: {
	owner: string;
	repo: string;
	defaultBranch: string;
	markdown: string;
}) {
	const components = useMemo(
		() => readmeComponents(owner, repo, defaultBranch),
		[owner, repo, defaultBranch],
	);
	return (
		<section
			aria-label="Project README"
			className="mt-4 min-w-0 max-w-full [overflow-wrap:anywhere]"
		>
			<style>{highlightCss}</style>
			<h2 className="type-heading text-dirt-color mb-6">Project README</h2>
			<ReactMarkdown
				remarkPlugins={[remarkGfm]}
				rehypePlugins={[rehypeRaw, [rehypeSanitize, readmeSchema], plainDashes]}
				components={components}
			>
				{markdown}
			</ReactMarkdown>
		</section>
	);
}

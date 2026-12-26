import { useEffect, useId, useRef, useState } from "react";

// Load the renderer only for READMEs containing a Mermaid block.
const renderer = import("mermaid").then(({ default: mermaid }) => {
	mermaid.initialize({
		startOnLoad: false,
		securityLevel: "strict",
		suppressErrorRendering: true,
		maxTextSize: 50_000,
		htmlLabels: false,
		flowchart: { htmlLabels: false, useMaxWidth: true },
	});
	return mermaid;
});

export default function MermaidDiagram({ code }: { code: string }) {
	const id = `readme-diagram-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
	const container = useRef<HTMLDivElement>(null);
	const [failedCode, setFailedCode] = useState<string | null>(null);
	const failed = failedCode === code;

	useEffect(() => {
		let cancelled = false;
		async function render() {
			try {
				const mermaid = await renderer;
				const { svg } = await mermaid.render(id, code);
				if (!cancelled && container.current) {
					// Mermaid's strict mode sanitizes SVG and disables diagram click handlers.
					container.current.innerHTML = svg;
				}
			} catch {
				if (!cancelled) setFailedCode(code);
			}
		}
		void render();
		return () => {
			cancelled = true;
		};
	}, [code, id]);

	return (
		<div className="my-6 min-w-0 max-w-full">
			{failed ? (
				<p className="type-small text-text-primary">
					This diagram could not be displayed. Its source is available below.
				</p>
			) : (
				<div
					ref={container}
					role="img"
					aria-label="Project flow diagram"
					className="max-w-full overflow-x-auto rounded-sm border border-border p-4 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
				/>
			)}
			<details className="mt-3">
				<summary className="cursor-pointer py-2 text-sm font-ibm-plex-mono text-primary-strong focus-visible:outline-2 focus-visible:outline-primary">
					View diagram source
				</summary>
				<pre className="max-w-full overflow-x-auto bg-code-background p-4 text-sm text-white">
					<code>{code}</code>
				</pre>
			</details>
		</div>
	);
}

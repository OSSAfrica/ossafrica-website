import { Buffer } from "node:buffer";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import {
	escapeHtml,
	type SocialPage,
	socialHead,
	socialPages,
} from "../src/lib/social.ts";

const root = fileURLToPath(new URL("../", import.meta.url));
const imagesOnly = process.argv.includes("--images-only");
const outputFlag = process.argv.indexOf("--out-dir");
const output =
	outputFlag >= 0
		? resolve(process.argv[outputFlag + 1])
		: join(root, imagesOnly ? "public" : "dist");
const logo = Buffer.from(
	await readFile(
		join(root, "src/assets/images/ossafrica-logo-main-transparent.png"),
	),
).toString("base64");
const fontFiles = ["Medium", "Bold", "ExtraBold"].map((weight) =>
	join(root, `src/assets/fonts/BricolageGrotesque-${weight}.ttf`),
);

const weave = Buffer.from(
	await readFile(join(root, "src/assets/images/woven-band.svg")),
).toString("base64");
const font = { fontFiles, loadSystemFonts: false };

type Weight = 500 | 700 | 800;

function textTag(
	value: string,
	x: number,
	y: number,
	size: number,
	color: string,
	weight: Weight,
): string {
	// The heaviest weight is drawn for large text, so it is set a little tighter.
	const [family, spacing] =
		weight === 800
			? ["Bricolage Grotesque 48pt", size * -0.015]
			: ["Bricolage Grotesque 24pt", 0];
	return `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" letter-spacing="${spacing}" fill="${color}">${escapeHtml(value)}</text>`;
}

function textWidth(value: string, size: number, weight: Weight): number {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="300">${textTag(value, 0, 150, size, "#000", weight)}</svg>`;
	return new Resvg(svg, { font }).getBBox()?.width ?? 0;
}

/** Breaks text into lines that fit. Cut text ends in an ellipsis. */
function wrap(
	text: string,
	size: number,
	weight: Weight,
	maxWidth: number,
	maxLines = Number.POSITIVE_INFINITY,
): string[] {
	const fits = (value: string) => textWidth(value, size, weight) <= maxWidth;
	const lines: string[] = [];
	for (const word of text.trim().split(/\s+/)) {
		const last = lines.at(-1);
		if (last !== undefined && fits(`${last} ${word}`))
			lines[lines.length - 1] = `${last} ${word}`;
		else lines.push(word);
	}
	if (lines.length <= maxLines) return lines;
	const kept = lines.slice(0, maxLines);
	let end = kept[maxLines - 1];
	while (!fits(`${end}…`)) end = end.slice(0, end.lastIndexOf(" "));
	kept[maxLines - 1] = `${end.replace(/[.,;:]$/, "")}…`;
	return kept;
}

const LEFT = 64;
const TEXT_WIDTH = 690;

/** Evens out the lines, so none is left with a single word. */
function balance(text: string, size: number, maxLines: number): string[] {
	let lines = wrap(text, size, 500, TEXT_WIDTH);
	if (lines.length > maxLines)
		return wrap(text, size, 500, TEXT_WIDTH, maxLines);
	const count = lines.length;
	for (let width = TEXT_WIDTH - 20; width > 200; width -= 20) {
		const narrower = wrap(text, size, 500, width);
		if (narrower.length > count) break;
		lines = narrower;
	}
	return lines;
}

/** The largest headline that fits in three lines. */
function fitHeadline(headline: string): { size: number; lines: string[] } {
	for (let size = 96; ; size -= 4) {
		const lines = headline.includes("\n")
			? headline.split("\n")
			: wrap(headline, size, 800, TEXT_WIDTH);
		const fits =
			lines.length <= 3 &&
			lines.every((line) => textWidth(line, size, 800) <= TEXT_WIDTH);
		if (fits || size <= 48) return { size, lines };
	}
}

function card(page: SocialPage): string {
	const [background, ink, accent] = {
		light: ["#f7e7d9", "#452828", "#8a4f1a"],
		orange: ["#d78941", "#331b1b", "#331b1b"],
		dark: ["#452828", "#fbf4da", "#e7b88d"],
	}[page.theme];
	const { size, lines } = fitHeadline(page.headline);
	const lineHeight = size * 1.06;
	const caption = balance(page.caption, 32, lines.length === 1 ? 3 : 2);
	// The headline and caption sit together, centred between the label and the address.
	const height = lines.length * lineHeight + 24 + caption.length * 42;
	const top = 118 + (408 - height) / 2;
	const captionTop = top + lines.length * lineHeight + 24;
	return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
	<rect width="1200" height="630" fill="${background}"/>
	${textTag(page.category, LEFT, 90, 30, accent, 700)}
	${lines.map((line, i) => textTag(line, LEFT - size * 0.04, top + size * 0.82 + i * lineHeight, size, ink, 800)).join("")}
	${caption.map((line, i) => textTag(line, LEFT, captionTop + 30 + i * 42, 32, ink, 500)).join("")}
	${textTag(`${page.cta} at ossafrica.org`, LEFT, 572, 30, accent, 700)}
	<rect x="844" width="356" height="630" fill="#fbfbf9"/>
	${[0, 1, 2, 3].map((i) => `<image x="804" y="${i * 160}" width="40" height="160" xlink:href="data:image/svg+xml;base64,${weave}"/>`).join("")}
	<image x="877" y="148" width="290" height="335" xlink:href="data:image/png;base64,${logo}"/>
	</svg>`;
}

await mkdir(join(output, "og"), { recursive: true });
let template = "";
if (!imagesOnly) template = await readFile(join(output, "index.html"), "utf8");
for (const page of socialPages) {
	const image = new Resvg(card(page), {
		font,
	})
		.render()
		.asPng();
	await writeFile(join(output, "og", `${page.key}.png`), image);
	if (imagesOnly) continue;
	const html = template.replace(
		/<!-- social:head:start -->[\s\S]*?<!-- social:head:end -->/,
		`<!-- social:head:start -->\n    ${socialHead(page)}\n    <!-- social:head:end -->`,
	);
	if (
		!template.includes("<!-- social:head:start -->") ||
		!template.includes("<!-- social:head:end -->")
	)
		throw new Error("Missing social metadata insertion point");
	// Pages resolves both encoded-slash links and decoded asset paths. Cover both
	// while keeping the existing encoded project URL as the canonical URL.
	const paths =
		page.path === "/"
			? ["index.html"]
			: [
					...new Set([
						page.path.slice(1),
						decodeURIComponent(page.path.slice(1)),
					]),
				].map((path) => `${path}.html`);
	for (const path of paths) {
		const target = join(output, path);
		await mkdir(dirname(target), { recursive: true });
		await writeFile(target, html);
	}
}
console.log(
	`Generated ${socialPages.length} branded 1200×630 social previews${imagesOnly ? "" : " and page HTML with share metadata"}.`,
);

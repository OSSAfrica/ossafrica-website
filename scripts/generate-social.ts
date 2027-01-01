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

function wrap(text: string, columns: number, maxLines: number): string[] {
	const lines: string[] = [];
	let remaining = text.replace(/\s+/g, " ").trim();
	while (remaining && lines.length < maxLines) {
		if (remaining.length <= columns) {
			lines.push(remaining);
			break;
		}
		if (lines.length === maxLines - 1) {
			lines.push(`${remaining.slice(0, columns - 1).trimEnd()}…`);
			break;
		}
		let split = remaining.lastIndexOf(" ", columns);
		if (split < columns / 3) split = remaining.lastIndexOf("-", columns) + 1;
		if (split < columns / 3) split = columns;
		lines.push(remaining.slice(0, split).trim());
		remaining = remaining.slice(split).trim();
	}
	return lines;
}

function card(page: SocialPage): string {
	const dark = page.theme === "dark";
	const orange = page.theme === "orange";
	const background = dark ? "#452828" : orange ? "#d78941" : "#fbf8f3";
	const ink = dark ? "#fbf8f3" : "#452828";
	const secondary = dark ? "#dec6c6" : orange ? "#452828" : "#694b36";
	const accent = dark ? "#e7b88d" : orange ? "#452828" : "#a15f22";
	let size = 64;
	let headlines = page.headline.includes("\n")
		? page.headline.split("\n")
		: wrap(page.headline, 19, 3);
	while (headlines.some((line) => line.length * size * 0.6 > 714)) size -= 2;
	if (size < 50) {
		size = 58;
		headlines = wrap(page.headline, 20, 3);
	}
	const start = headlines.length > 2 ? 259 : headlines.length === 2 ? 280 : 310;
	const caption = wrap(page.caption, 52, 2);
	const text = (
		value: string,
		x: number,
		y: number,
		fontSize: number,
		color: string,
		bold = false,
		extra = "",
	) =>
		`<text x="${x}" y="${y}" font-family="Bricolage Grotesque 24pt" font-size="${fontSize}" font-weight="${bold ? 700 : 500}" fill="${color}" ${extra}>${escapeHtml(value)}</text>`;
	/** In the site's heading font. */
	const heading = (
		value: string,
		x: number,
		y: number,
		fontSize: number,
		spacing: number,
	) =>
		`<text x="${x}" y="${y}" font-family="Bricolage Grotesque 48pt" font-size="${fontSize}" font-weight="800" letter-spacing="${spacing}" fill="${ink}">${escapeHtml(value)}</text>`;
	// An opaque backing and dark keyline keep the pale logo shapes distinct
	// on every card theme without changing the original brand colours.
	return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
	<defs>
        <filter id="logo-keyline" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
            <feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="expanded"/>
            <feFlood flood-color="#452828" result="outline-color"/>
            <feComposite in="outline-color" in2="expanded" operator="in" result="outline"/>
            <feMerge><feMergeNode in="outline"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
    </defs>
    <rect width="1200" height="630" fill="${background}"/>
	<rect width="9" height="630" fill="${dark ? "#d78941" : "#5f3737"}"/>
	<path d="M800 0V630" stroke="${ink}" stroke-opacity=".12"/>
	<path d="M817 104H1138M817 528H1138" stroke="${ink}" stroke-opacity=".13"/>
	<circle cx="821" cy="104" r="4" fill="${accent}"/><circle cx="1134" cy="528" r="4" fill="${accent}"/>
	${heading("OSSAfrica", 64, 79, 36, -0.5)}
	${text("OPEN SOURCE & SECURITY AFRICA", 66, 106, 12, secondary, false, 'letter-spacing="1.6"')}
	${text(page.category.toUpperCase(), 64, 177, 15, accent, true, 'letter-spacing="1.5"')}
	${headlines.map((line, i) => heading(line, 60, start + i * (size + 10), size, -1)).join("")}
	${caption.map((line, i) => text(line, 65, 475 + i * 29, 20, secondary)).join("")}
	<ellipse cx="984" cy="317" rx="158" ry="194" fill="#ffffff"/>
	<image x="837" y="144" width="294" height="340" filter="url(#logo-keyline)" xlink:href="data:image/png;base64,${logo}"/>
	<path d="M64 540H1136" stroke="${ink}" stroke-opacity=".2"/>
	<rect x="64" y="558" width="330" height="52" rx="4" fill="${ink}"/>
    ${text(page.cta, 87, 591, 20, background, true)}
    <path d="M353 584H371M364 577L371 584L364 591" fill="none" stroke="${background}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${text("ossafrica.org", 425, 592, 18, ink, true)}
	${text("BUILD IN THE OPEN.", 897, 591, 15, ink, false, 'letter-spacing="1"')}
	</svg>`;
}

await mkdir(join(output, "og"), { recursive: true });
let template = "";
if (!imagesOnly) template = await readFile(join(output, "index.html"), "utf8");
for (const page of socialPages) {
	const image = new Resvg(card(page), {
		font: { fontFiles, loadSystemFonts: false },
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

import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { expect, it } from "vitest";
import { escapeHtml, SITE_URL, socialPages } from "../src/lib/social";

it("builds crawler-visible HTML and valid PNGs for every page without changing the app entry point", async () => {
	const output = await mkdtemp(join(tmpdir(), "ossafrica-social-"));
	try {
		await writeFile(
			join(output, "index.html"),
			'<html><head><!-- social:head:start --><title>Before</title><!-- social:head:end --></head><body><div id="app"></div><script src="/assets/test.js"></script></body></html>',
		);
		const generate = () =>
			promisify(execFile)(process.execPath, [
				"--experimental-strip-types",
				"scripts/generate-social.ts",
				"--out-dir",
				output,
			]);
		await generate();
		for (const page of socialPages) {
			const path =
				page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`;
			const html = await readFile(join(output, path), "utf8");
			expect(html).toContain(`<title>${escapeHtml(page.title)}</title>`);
			expect(html).toContain(
				`property="og:url" content="${SITE_URL}${page.path}"`,
			);
			expect(html).toContain('src="/assets/test.js"');
			expect(html.match(/property="og:image"/g)).toHaveLength(1);
			expect(html.match(/name="description"/g)).toHaveLength(1);
			if (page.path.includes("%2F"))
				expect(
					await readFile(
						join(output, `${decodeURIComponent(page.path.slice(1))}.html`),
						"utf8",
					),
				).toBe(html);
			const image = await readFile(join(output, "og", `${page.key}.png`));
			const header = new DataView(
				image.buffer,
				image.byteOffset,
				image.byteLength,
			);
			expect(header.getUint32(0)).toBe(0x89504e47);
			expect(header.getUint32(16)).toBe(1200);
			expect(header.getUint32(20)).toBe(630);
			expect(image.byteLength).toBeLessThan(500_000);
		}
		await generate(); // Re-running the build must be safe and deterministic.
	} finally {
		await rm(output, { recursive: true, force: true });
	}
}, 30_000);

import { describe, expect, it } from "vitest";
import {
	getSocialPage,
	OG_IMAGE_VERSION,
	SITE_URL,
	socialHead,
	socialMeta,
	socialPages,
} from "./social";

describe("page social previews", () => {
	it("gives every main page, known project, and event its own image and canonical URL", () => {
		expect(new Set(socialPages.map((page) => page.key)).size).toBe(
			socialPages.length,
		);
		expect(new Set(socialPages.map((page) => page.path)).size).toBe(
			socialPages.length,
		);
		for (const path of [
			"/",
			"/about-us",
			"/team",
			"/community",
			"/volunteer",
			"/volunteer/apply",
			"/projects",
			"/events",
			"/code-of-conduct",
			"/projects/OSSAfrica%2Fskillguard",
			"/events/advancing-open-source-security-in-africa",
		]) {
			const page = getSocialPage(path);
			expect(page.path).toBe(path);
			expect(socialMeta(page)).toContainEqual({
				property: "og:image",
				content: `${SITE_URL}/og/${page.key}.png?v=${OG_IMAGE_VERSION}`,
			});
		}
	});
	it("uses our names for projects instead of their repository names", () => {
		expect(getSocialPage("/projects/OSSAfrica%2Ffunkwiz").headline).toBe(
			"Funkwiz",
		);
		expect(
			getSocialPage("/projects/OSSAfrica%2Fhomebrew-skillguard").headline,
		).toBe("SkillGuard Homebrew installer");
	});
	it("normalizes encoded slashes, path casing, and trailing slashes", () => {
		const canonical = getSocialPage("/projects/OSSAfrica%2Fskillguard");
		expect(getSocialPage("/projects/ossafrica%2fskillguard/")).toBe(canonical);
		expect(getSocialPage("/projects/OSSAfrica/skillguard")).toBe(canonical);
		expect(getSocialPage("/about-us/").path).toBe("/about-us");
	});
	it("escapes external project descriptions before writing HTML", () => {
		const page = {
			...socialPages[0],
			title: 'Project "preview" <unsafe>',
			description: '"><script>alert(1)</script>&',
		};
		const html = socialHead(page);
		expect(html).not.toContain("<script>");
		expect(html).toContain(
			"&quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt;&amp;",
		);
	});
	it("provides usable section metadata for projects discovered after the build", () => {
		expect(getSocialPage("/projects/OSSAfrica%2Fnew-project").key).toBe(
			"projects",
		);
		expect(getSocialPage("/%not-valid").key).toBe("home");
	});
});

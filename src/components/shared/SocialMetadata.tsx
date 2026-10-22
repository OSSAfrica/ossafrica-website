import { useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { getSocialPage, SITE_URL, socialMeta } from "@/lib/social";

/** Keep the build-time metadata current during client-side navigation. */
export default function SocialMetadata() {
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});
	useEffect(() => {
		const page = getSocialPage(pathname);
		document.title = page.title;
		for (const descriptor of socialMeta(page)) {
			const attribute = descriptor.property ? "property" : "name";
			const value = descriptor.property ?? descriptor.name;
			if (!value) continue;
			let tag = document.head.querySelector<HTMLMetaElement>(
				`meta[${attribute}="${value}"]`,
			);
			if (!tag) {
				tag = document.createElement("meta");
				tag.setAttribute(attribute, value);
				document.head.appendChild(tag);
			}
			tag.content = descriptor.content;
		}
		let canonical = document.head.querySelector<HTMLLinkElement>(
			'link[rel="canonical"]',
		);
		if (!canonical) {
			canonical = document.createElement("link");
			canonical.rel = "canonical";
			document.head.appendChild(canonical);
		}
		canonical.href = `${SITE_URL}${page.path}`;
	}, [pathname]);
	return null;
}

import { useEffect, useRef, useState } from "react";
import { VOLUNTEER_CONTACT_EMAIL } from "@/data/volunteer";
import { TURNSTILE_SITE_KEY } from "@/lib/volunteer-config";

interface TurnstileApi {
	render: (element: HTMLElement, options: object) => string;
	remove: (id: string) => void;
}

declare global {
	interface Window {
		turnstile?: TurnstileApi;
	}
}

const SCRIPT =
	"https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let loading: Promise<void> | undefined;

function loadTurnstile() {
	loading ??= new Promise<void>((resolve, reject) => {
		const script = document.createElement("script");
		script.src = SCRIPT;
		script.onload = () => resolve();
		script.onerror = () => {
			loading = undefined;
			script.remove();
			reject(new Error("Turnstile did not load"));
		};
		document.head.appendChild(script);
	});
	return loading;
}

/**
 * Cloudflare's spam check. Most people only see it tick itself. Each token works
 * once, so change the `key` prop to get a new one after a failed attempt.
 */
export default function Turnstile({
	onToken,
}: {
	onToken: (token: string) => void;
}) {
	const box = useRef<HTMLDivElement>(null);
	const report = useRef(onToken);
	report.current = onToken;
	const [failed, setFailed] = useState(false);

	useEffect(() => {
		let widget: string | undefined;
		let gone = false;
		loadTurnstile()
			.then(() => {
				if (gone || !box.current) return;
				widget = window.turnstile?.render(box.current, {
					sitekey: TURNSTILE_SITE_KEY,
					theme: "light",
					size: "flexible",
					callback: (token: string) => {
						setFailed(false);
						report.current(token);
					},
					"expired-callback": () => report.current(""),
					"error-callback": () => {
						setFailed(true);
						report.current("");
					},
				});
			})
			.catch(() => !gone && setFailed(true));
		return () => {
			gone = true;
			report.current("");
			if (widget) window.turnstile?.remove(widget);
		};
	}, []);

	return (
		<div>
			<div ref={box} className="max-w-sm" />
			{failed && (
				<p role="alert" className="type-body text-red-700">
					The spam check didn't load. Turn off any ad blocker for this page and
					refresh; your answers are saved. If it still fails, email{" "}
					{VOLUNTEER_CONTACT_EMAIL}.
				</p>
			)}
		</div>
	);
}

import { useNavigate } from "@tanstack/react-router";
import { Globe, Plus, X } from "lucide-react";
import {
	type ChangeEvent,
	type FormEvent,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";
import JoinButtons from "@/components/shared/JoinButtons";
import { Button } from "@/components/ui/button";
import {
	Combobox,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxInput,
	ComboboxItem,
	ComboboxList,
} from "@/components/ui/combobox";
import { FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroupAddon } from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { COUNTRIES, countrySearchText } from "@/data/countries";
import {
	VOLUNTEER_CONTACT_EMAIL,
	VOLUNTEER_STEPS,
	VOLUNTEER_TEAMS,
} from "@/data/volunteer";
import { matchesWords } from "@/lib/match-words";
import {
	MAX_EXTRA_LINKS,
	MAX_LENGTHS,
	VOLUNTEER_HOURS,
	type VolunteerErrors,
	type VolunteerField,
	validateApplication,
} from "@/lib/volunteer-application";
import { TURNSTILE_SITE_KEY } from "@/lib/volunteer-config";
import {
	clearDraft,
	loadDraft,
	saveDraft,
	type TextField,
	teamOf,
	UNDECIDED,
	type VolunteerDraft,
} from "@/lib/volunteer-draft";
import {
	Agreement,
	comboboxClass,
	describe,
	inputClass,
	itemClass,
	LinkInput,
	labelClass,
	popupClass,
	Question,
	SelectInput,
} from "./fields";
import Turnstile from "./Turnstile";

function check(draft: VolunteerDraft, adult: boolean, consent: boolean) {
	const input = {
		...draft,
		team: teamOf(draft.role),
		links: draft.links.map((link) => link.value),
		adult,
		consent,
	};
	const result = validateApplication(input);
	return { input, errors: result.ok ? {} : result.errors };
}

function Sent({ role, email }: { role: string; email: string }) {
	const heading = useRef<HTMLHeadingElement>(null);
	useEffect(() => heading.current?.focus(), []);
	return (
		<div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
			<div className="lg:col-span-7">
				<h1
					ref={heading}
					tabIndex={-1}
					className="type-title scroll-mt-40 text-dirt-color outline-none"
				>
					Application received
				</h1>
				<p className="type-lead mt-6 max-w-2xl wrap-anywhere text-text-primary">
					{role === UNDECIDED
						? "Thanks for applying. We'll help you find a role that fits."
						: `Thanks for applying for the ${role} role.`}{" "}
					We'll reply to {email}.
				</p>
				<p className="type-body mt-8 mb-3 text-text-primary">
					While you wait, come and say hello.
				</p>
				<JoinButtons />
			</div>
			<div className="border-t border-input pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
				<h2 className="type-subheading mb-4 text-dirt-color">
					What happens next
				</h2>
				<NextSteps />
			</div>
		</div>
	);
}

function NextSteps() {
	return (
		<ol className="flex flex-col gap-4">
			{VOLUNTEER_STEPS.slice(1).map((step, index) => (
				<li key={step.title} className="flex gap-3">
					<span aria-hidden="true" className="type-card text-dirt-color">
						{index + 1}.
					</span>
					<div>
						<p className="type-card text-dirt-color">{step.title}</p>
						<p className="type-body text-text-primary">{step.description}</p>
					</div>
				</li>
			))}
		</ol>
	);
}

export default function ApplicationForm({
	linkedRole,
}: {
	/** The role in the link that opened the form. */
	linkedRole?: string;
}) {
	const navigate = useNavigate();
	const [draft, setDraft] = useState(() => loadDraft(linkedRole));
	const [adult, setAdult] = useState(false);
	const [consent, setConsent] = useState(false);
	const [errors, setErrors] = useState<VolunteerErrors>({});
	const [failure, setFailure] = useState("");
	const [status, setStatus] = useState<"editing" | "sending" | "sent">(
		"editing",
	);
	const [token, setToken] = useState("");
	const [attempt, setAttempt] = useState(0);
	const [showExtras, setShowExtras] = useState(() =>
		Boolean(
			draft.discord || draft.linkedin || draft.github || draft.links.length,
		),
	);
	const addLinkButton = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (status !== "sent") saveDraft(draft);
	}, [draft, status]);

	// The linked role is in the draft now. Left in the address, it would undo a
	// different choice on refresh.
	useEffect(() => {
		if (linkedRole)
			navigate({
				to: "/volunteer/apply",
				search: {},
				replace: true,
				resetScroll: false,
			});
	}, [linkedRole, navigate]);

	function update(changes: Partial<VolunteerDraft>) {
		setDraft((before) => ({ ...before, ...changes }));
		setErrors((before) => {
			const after = { ...before };
			for (const field of Object.keys(changes))
				delete after[field as VolunteerField];
			return after;
		});
	}

	function agree(field: "adult" | "consent", save: (value: boolean) => void) {
		return (value: boolean) => {
			save(value);
			setErrors((before) => ({ ...before, [field]: undefined }));
		};
	}

	function textField(name: TextField & VolunteerField, hint?: boolean) {
		return {
			...describe(name, errors[name], hint),
			name,
			value: draft[name],
			onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
				update({ [name]: event.target.value }),
		};
	}

	function setLinks(links: VolunteerDraft["links"]) {
		setDraft((before) => ({ ...before, links }));
		// Links are numbered by position, so old errors may no longer match.
		setErrors(
			(before) =>
				Object.fromEntries(
					Object.entries(before).filter(([field]) => !/^link-/.test(field)),
				) as VolunteerErrors,
		);
	}

	/** Shows the errors and moves to the first one in page order. */
	function showErrors(next: VolunteerErrors) {
		const fields = Object.keys(next);
		setErrors(next);
		if (fields.some((field) => /^(discord|linkedin|github|link-)/.test(field)))
			setShowExtras(true);
		// Wait for the extra fields to open before looking for them.
		requestAnimationFrame(() => {
			fields
				.map((field) => document.getElementById(field))
				.filter((element) => element !== null)
				.sort((a, b) =>
					a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
						? -1
						: 1,
				)[0]
				?.focus();
		});
	}

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (status === "sending") return;
		setFailure("");
		const { input, errors: found } = check(draft, adult, consent);
		if (Object.keys(found).length > 0) return showErrors(found);
		if (TURNSTILE_SITE_KEY && !token)
			return setFailure(
				"The spam check is still running. Wait a moment, then send again.",
			);

		const website = new FormData(event.currentTarget).get("website");
		setErrors({});
		setStatus("sending");
		let problem = `We couldn't save your application. Your answers are still here, so please try again. If it keeps failing, email ${VOLUNTEER_CONTACT_EMAIL}.`;
		try {
			const response = await fetch("/api/volunteer", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ ...input, website, turnstileToken: token }),
				signal: AbortSignal.timeout(40_000),
			});
			const body = (await response.json()) as {
				ok?: boolean;
				errors?: VolunteerErrors;
				closed?: boolean;
				spam?: boolean;
			};
			if (response.ok && body.ok === true) {
				clearDraft();
				return setStatus("sent");
			}
			if (body.errors) {
				setStatus("editing");
				setAttempt(attempt + 1);
				return showErrors(body.errors);
			}
			if (body.closed)
				problem =
					"Applications have just closed, so we couldn't accept this one. Join us on Discord or WhatsApp to hear when they open again.";
			if (body.spam)
				problem = `The spam check didn't pass. Refresh the page and send again; your answers are saved. If it keeps failing, email ${VOLUNTEER_CONTACT_EMAIL}.`;
		} catch {
			// Offline or timed out: the general message fits.
		}
		setStatus("editing");
		setAttempt(attempt + 1); // Each spam check token works only once.
		setFailure(problem);
	}

	if (status === "sent") return <Sent role={draft.role} email={draft.email} />;

	const chosenRole = VOLUNTEER_TEAMS.flatMap((team) => team.roles).find(
		(role) => role.title === draft.role,
	);

	return (
		<div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
			<div className="flex flex-col gap-10 lg:sticky lg:top-28 lg:col-span-5 lg:self-start lg:pr-16">
				<div>
					<h1 className="type-title text-dirt-color">
						Apply to <Highlight>Volunteer</Highlight>
					</h1>
					<p className="type-lead mt-6 text-text-primary">
						It takes about two minutes. You don't need to be a developer, and
						beginners are welcome.
					</p>
				</div>
				<div className="hidden border-t border-input pt-8 lg:block">
					<h2 className="type-subheading mb-4 text-dirt-color">
						After you apply
					</h2>
					<NextSteps />
				</div>
			</div>

			<form
				onSubmit={submit}
				noValidate
				aria-label="Volunteer application"
				className="flex min-w-0 flex-col gap-8 lg:col-span-7"
			>
				<Question
					name="role"
					label="Role"
					hint={
						chosenRole?.description ??
						(draft.role === UNDECIDED
							? "That's fine. We'll help you find a good fit."
							: "Not sure? Choose the last one and we'll help you find a fit.")
					}
					error={errors.role}
				>
					<SelectInput
						{...describe("role", errors.role, true)}
						name="role"
						aria-required
						value={draft.role}
						onChange={(event) => update({ role: event.target.value })}
					>
						<option value="">Choose a role</option>
						{VOLUNTEER_TEAMS.map((team) => (
							<optgroup key={team.name} label={team.name}>
								{team.roles.map((role) => (
									<option key={role.title}>{role.title}</option>
								))}
							</optgroup>
						))}
						<option value={UNDECIDED}>I'm not sure yet</option>
					</SelectInput>
				</Question>

				<div className="grid items-start gap-x-6 gap-y-8 md:grid-cols-2">
					<Question name="fullName" label="Full name" error={errors.fullName}>
						<Input
							{...textField("fullName")}
							aria-required
							autoComplete="name"
							maxLength={MAX_LENGTHS.fullName}
							className={inputClass}
						/>
					</Question>
					<Question name="email" label="Email address" error={errors.email}>
						<Input
							{...textField("email")}
							type="email"
							aria-required
							autoComplete="email"
							maxLength={MAX_LENGTHS.email}
							className={inputClass}
						/>
					</Question>
					<Question
						name="country"
						label="Country you're based in"
						error={errors.country}
					>
						<Combobox
							items={COUNTRIES}
							filter={(country, query) =>
								matchesWords(countrySearchText(country), query)
							}
							value={draft.country || null}
							onValueChange={(country) => update({ country: country ?? "" })}
						>
							<ComboboxInput
								{...describe("country", errors.country)}
								aria-required
								placeholder="Search countries"
								className={comboboxClass}
							/>
							<ComboboxContent className={popupClass}>
								<ComboboxEmpty>
									No match. Choose "Other" if needed.
								</ComboboxEmpty>
								<ComboboxList>
									{(item: string) => (
										<ComboboxItem key={item} value={item} className={itemClass}>
											{item}
										</ComboboxItem>
									)}
								</ComboboxList>
							</ComboboxContent>
						</Combobox>
					</Question>

					<Question name="hours" label="Hours each week" error={errors.hours}>
						<SelectInput
							{...describe("hours", errors.hours)}
							name="hours"
							aria-required
							value={draft.hours}
							onChange={(event) => update({ hours: event.target.value })}
						>
							<option value="">Choose your hours</option>
							{VOLUNTEER_HOURS.map((hours) => (
								<option key={hours}>{hours}</option>
							))}
						</SelectInput>
					</Question>
				</div>

				<Question
					name="experience"
					label="What would you like to do, and what have you done before?"
					hint="A few sentences is plenty. It's fine if you're just starting out."
					error={errors.experience}
				>
					<Textarea
						{...textField("experience", true)}
						aria-required
						maxLength={MAX_LENGTHS.experience}
						className={`${inputClass} h-auto min-h-32 py-3`}
					/>
				</Question>

				{showExtras ? (
					<FieldSet className="gap-6">
						<FieldLegend className={labelClass}>
							Discord and links to your work{" "}
							<span className="font-normal">(optional)</span>
						</FieldLegend>
						<div className="grid items-start gap-6 md:grid-cols-2">
							<Question
								name="discord"
								label="Discord username"
								error={errors.discord}
							>
								<Input
									{...textField("discord")}
									maxLength={MAX_LENGTHS.discord}
									className={inputClass}
								/>
							</Question>
							<Question
								name="linkedin"
								label="LinkedIn"
								error={errors.linkedin}
							>
								<LinkInput
									{...textField("linkedin")}
									icon={<FaLinkedin aria-hidden="true" />}
									placeholder="Username or profile link"
								/>
							</Question>
							<Question name="github" label="GitHub" error={errors.github}>
								<LinkInput
									{...textField("github")}
									icon={<FaGithub aria-hidden="true" />}
									placeholder="Username or profile link"
								/>
							</Question>
						</div>
						{draft.links.map((link, index) => {
							const name = `link-${index}` as const;
							return (
								<Question
									key={link.key}
									name={name}
									label={`Other link ${index + 1}`}
									error={errors[name]}
								>
									<LinkInput
										{...describe(name, errors[name])}
										name={name}
										value={link.value}
										onChange={(event) =>
											setLinks(
												draft.links.map((other) =>
													other.key === link.key
														? { ...other, value: event.target.value }
														: other,
												),
											)
										}
										icon={<Globe aria-hidden="true" />}
										placeholder="Portfolio, blog or project"
									>
										<InputGroupAddon align="inline-end">
											<Button
												type="button"
												variant="ghost"
												size="icon"
												aria-label={`Remove other link ${index + 1}`}
												onClick={() => {
													setLinks(
														draft.links.filter(
															(other) => other.key !== link.key,
														),
													);
													addLinkButton.current?.focus();
												}}
												className="rounded-none text-dirt-color hover:bg-dirt-color hover:text-white"
											>
												<X />
											</Button>
										</InputGroupAddon>
									</LinkInput>
								</Question>
							);
						})}
						<AddButton
							ref={addLinkButton}
							full={draft.links.length >= MAX_EXTRA_LINKS}
							onClick={() => {
								const key = 1 + Math.max(-1, ...draft.links.map((l) => l.key));
								setLinks([...draft.links, { key, value: "" }]);
								const id = `link-${draft.links.length}`;
								requestAnimationFrame(() =>
									document.getElementById(id)?.focus(),
								);
							}}
						>
							Add another link
						</AddButton>
					</FieldSet>
				) : (
					<AddButton
						onClick={() => {
							setShowExtras(true);
							requestAnimationFrame(() =>
								document.getElementById("discord")?.focus(),
							);
						}}
					>
						Add Discord or links (optional)
					</AddButton>
				)}

				<div className="flex flex-col gap-6 border-t border-input pt-8">
					<Agreement
						name="adult"
						error={errors.adult}
						checked={adult}
						onChange={agree("adult", setAdult)}
					>
						I am 18 or older.
					</Agreement>
					<Agreement
						name="consent"
						error={errors.consent}
						checked={consent}
						onChange={agree("consent", setConsent)}
					>
						I agree that OSSAfrica may store these details to review my
						application and contact me about volunteering. I can ask for them to
						be deleted at{" "}
						<a
							href={`mailto:${VOLUNTEER_CONTACT_EMAIL}`}
							className="text-dirt-color underline underline-offset-2"
						>
							{VOLUNTEER_CONTACT_EMAIL}
						</a>
						.
					</Agreement>
				</div>
				{TURNSTILE_SITE_KEY && <Turnstile key={attempt} onToken={setToken} />}

				{/* Hidden from people; bots that fill it in are ignored. */}
				<div className="hidden" aria-hidden="true">
					<label>
						Website
						<input
							type="text"
							name="website"
							tabIndex={-1}
							autoComplete="off"
						/>
					</label>
				</div>

				{failure && (
					<p
						role="alert"
						className="type-body border border-red-700 p-4 text-red-700"
					>
						{failure}
					</p>
				)}
				<OSSButton
					type="submit"
					icon={false}
					disabled={status === "sending"}
					className="w-full disabled:cursor-wait disabled:opacity-60 sm:w-fit sm:px-8"
				>
					{status === "sending" ? "Sending..." : "Send Application"}
				</OSSButton>
			</form>
		</div>
	);
}

function AddButton({
	full = false,
	onClick,
	children,
	ref,
}: {
	full?: boolean;
	onClick: () => void;
	children: ReactNode;
	ref?: React.Ref<HTMLButtonElement>;
}) {
	return (
		<Button
			ref={ref}
			type="button"
			variant="outline"
			// Stays focusable at the limit, so removing a link can return here.
			aria-disabled={full}
			onClick={() => !full && onClick()}
			className="w-full h-12 rounded-none border-dashed border-dirt-color bg-transparent shadow-none font-ibm-plex-mono font-bold text-dirt-color hover:bg-dirt-color/5 hover:text-dirt-color aria-disabled:opacity-60 aria-disabled:cursor-not-allowed"
		>
			{full ? (
				`That's the most you can add (${MAX_EXTRA_LINKS})`
			) : (
				<>
					<Plus /> {children}
				</>
			)}
		</Button>
	);
}

import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Check, Globe, Plus, X } from "lucide-react";
import {
	type ChangeEvent,
	type FormEvent,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { cardClass } from "@/components/primitives/Card";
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
import { FieldError, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroupAddon } from "@/components/ui/input-group";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { COUNTRIES, countrySearchText } from "@/data/countries";
import { VOLUNTEER_CONTACT_EMAIL, VOLUNTEER_STEPS } from "@/data/volunteer";
import { matchesWords } from "@/lib/match-words";
import { cn } from "@/lib/utils";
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
	UNDECIDED,
	type VolunteerDraft,
} from "@/lib/volunteer-draft";
import {
	Agreement,
	checkClass,
	comboboxClass,
	describe,
	inputClass,
	itemClass,
	LinkInput,
	labelClass,
	popupClass,
	Question,
} from "./fields";
import RolePicker from "./RolePicker";
import Turnstile from "./Turnstile";

const STEPS = ["Your role", "About you", "Review and send"];
const LAST_STEP = STEPS.length;

/** The step that asks for an answer. */
function stepOf(field: string): number {
	if (field === "role" || field === "hours") return 1;
	return field === "adult" || field === "consent" ? 3 : 2;
}

function check(draft: VolunteerDraft, adult: boolean, consent: boolean) {
	const input = {
		...draft,
		links: draft.links.map((link) => link.value),
		adult,
		consent,
	};
	const result = validateApplication(input);
	return { input, errors: result.ok ? {} : result.errors };
}

function errorsIn(step: number, errors: VolunteerErrors): VolunteerErrors {
	return Object.fromEntries(
		Object.entries(errors).filter(
			([field, message]) => message && stepOf(field) === step,
		),
	);
}

function Progress({ step }: { step: number }) {
	return (
		<ol className="grid grid-cols-3 gap-2 md:gap-4">
			{STEPS.map((name, index) => {
				const number = index + 1;
				const done = number < step;
				return (
					<li
						key={name}
						aria-current={number === step ? "step" : undefined}
						className={cn(
							"border-t-4 pt-3",
							number <= step ? "border-dirt-color" : "border-border",
						)}
					>
						<span
							className={cn(
								"type-small flex items-center gap-2",
								number === step
									? "font-bold text-dirt-color"
									: "text-text-primary",
							)}
						>
							{done && <Check size={16} aria-hidden="true" />}
							<span>
								<span className="sr-only">
									Step {number} of {LAST_STEP}:{" "}
								</span>
								{name}
								{done && <span className="sr-only"> (done)</span>}
							</span>
						</span>
					</li>
				);
			})}
		</ol>
	);
}

function Summary({
	title,
	onEdit,
	rows,
}: {
	title: string;
	onEdit: () => void;
	rows: [label: string, value: string][];
}) {
	return (
		<section className="border border-border bg-white p-6 md:p-8">
			<div className="mb-4 flex items-center justify-between gap-4">
				<h3 className="type-card text-dirt-color">{title}</h3>
				<OSSButton
					onClick={onEdit}
					variant="outline"
					size="small"
					icon={false}
					aria-label={`Edit ${title.toLowerCase()}`}
				>
					Edit
				</OSSButton>
			</div>
			<dl className="grid gap-4 md:grid-cols-2">
				{rows
					.filter(([, value]) => value)
					.map(([label, value]) => (
						<div
							key={label}
							className={cn("min-w-0", value.length > 60 && "md:col-span-2")}
						>
							<dt className="type-small text-text-primary">{label}</dt>
							<dd className="type-body whitespace-pre-line wrap-anywhere text-dirt-color">
								{value}
							</dd>
						</div>
					))}
			</dl>
		</section>
	);
}

function Sent({ role, email }: { role: string; email: string }) {
	const heading = useRef<HTMLHeadingElement>(null);
	useEffect(() => heading.current?.focus(), []);
	return (
		<div className={cn(cardClass, "max-w-3xl gap-6")}>
			<div>
				<h2
					ref={heading}
					tabIndex={-1}
					className="type-heading scroll-mt-40 text-dirt-color outline-none"
				>
					Application <Highlight>received</Highlight>
				</h2>
				<p className="type-lead mt-3 wrap-anywhere text-text-primary">
					{role === UNDECIDED
						? "Thanks for applying. We'll help you find a role that fits."
						: `Thanks for applying for the ${role} role.`}{" "}
					We'll reply to {email}.
				</p>
			</div>
			<NextSteps />
			<div className="flex flex-col gap-3">
				<p className="type-body text-text-primary">
					While you wait, come and say hello.
				</p>
				<JoinButtons />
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
						<h3 className="type-card text-dirt-color">{step.title}</h3>
						<p className="type-body text-text-primary">{step.description}</p>
					</div>
				</li>
			))}
		</ol>
	);
}

export default function ApplicationForm({
	step: requestedStep,
	linkedRole,
}: {
	/** From the address, so the browser's back button moves between steps. */
	step: number;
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
	const [showLinks, setShowLinks] = useState(() =>
		Boolean(draft.linkedin || draft.github || draft.links.length),
	);
	const heading = useRef<HTMLHeadingElement>(null);
	const addLinkButton = useRef<HTMLButtonElement>(null);
	/** What to focus once the next step is on the page: a field or its heading. */
	const focusNext = useRef<string | null>(null);

	// Nobody can skip ahead of an unanswered step by editing the address.
	const unfinished = check(draft, true, true).errors;
	const step = [1, 2].find(
		(number) =>
			number < requestedStep &&
			Object.keys(errorsIn(number, unfinished)).length > 0,
	);
	const current = step ?? requestedStep;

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

	const shownStep = useRef(current);
	useEffect(() => {
		if (shownStep.current === current) return;
		shownStep.current = current;
		const field = focusNext.current;
		focusNext.current = null;
		(field && document.getElementById(field)
			? document.getElementById(field)
			: heading.current
		)?.focus();
	}, [current]);

	function goTo(next: number) {
		navigate({
			to: "/volunteer/apply",
			search: next === 1 ? {} : { step: next },
			resetScroll: false,
		});
	}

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
		const first = [1, 2, 3].find(
			(number) => Object.keys(errorsIn(number, next)).length > 0,
		);
		if (!first) return;
		const fields = Object.keys(errorsIn(first, next));
		setErrors(next);
		if (fields.some((field) => /^(linkedin|github|link-)/.test(field)))
			setShowLinks(true);
		if (first !== current) {
			focusNext.current = fields[0];
			return goTo(first);
		}
		// Wait for the links to open before looking for the fields.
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
		if (current < LAST_STEP) {
			const here = errorsIn(current, found);
			if (Object.keys(here).length > 0) return showErrors(here);
			setErrors({});
			return goTo(current + 1);
		}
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

	const titles: Record<
		number,
		[title: string, highlight: string, hint: string]
	> = {
		1: [
			"How would you like",
			"to help?",
			"You don't need to be a developer, and beginners are welcome.",
		],
		2: ["Tell us", "about yourself", "We only use this to review and reply."],
		3: ["Check your", "answers", "You can still change anything."],
	};
	const [title, highlight, hint] = titles[current];

	return (
		<div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] xl:gap-16">
			<form onSubmit={submit} noValidate className="flex flex-col gap-10">
				<Progress step={current} />
				<div>
					<h2
						ref={heading}
						tabIndex={-1}
						className="type-heading scroll-mt-40 text-dirt-color outline-none"
					>
						{title} <Highlight>{highlight}</Highlight>
					</h2>
					<p className="type-lead mt-2 text-text-primary">{hint}</p>
				</div>

				{current === 1 && (
					<>
						<RolePicker
							team={draft.team}
							role={draft.role}
							error={errors.role}
							onChange={(team, role) => update({ team, role })}
						/>
						<FieldSet className="gap-3">
							<FieldLegend id="hours-label" className={labelClass}>
								How many hours can you give each week?
							</FieldLegend>
							<RadioGroup
								value={draft.hours}
								onValueChange={(hours) => update({ hours })}
								aria-labelledby="hours-label"
								aria-required
								aria-invalid={Boolean(errors.hours)}
								aria-describedby={errors.hours ? "hours-error" : undefined}
								className="sm:grid-cols-3"
							>
								{VOLUNTEER_HOURS.map((option, index) => {
									const optionId = index === 0 ? "hours" : `hours-${index}`;
									return (
										<label
											key={option}
											htmlFor={optionId}
											className={`flex items-center gap-3 border bg-white p-4 type-body text-dirt-color cursor-pointer transition-colors hover:bg-primary-soft has-data-[state=checked]:border-dirt-color has-data-[state=checked]:bg-primary-soft has-data-[state=checked]:ring-2 has-data-[state=checked]:ring-dirt-color ${errors.hours ? "border-red-700" : "border-field-border"}`}
										>
											<RadioGroupItem
												id={optionId}
												value={option}
												className={`${checkClass} [&_svg]:fill-dirt-color`}
											/>
											{option}
										</label>
									);
								})}
							</RadioGroup>
							<FieldError id="hours-error" className="font-inter text-red-700">
								{errors.hours}
							</FieldError>
						</FieldSet>
					</>
				)}

				{current === 2 && (
					<div className="flex flex-col gap-8">
						<div className="grid items-start gap-6 md:grid-cols-2">
							<Question
								name="fullName"
								label="Full name"
								error={errors.fullName}
							>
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
									onValueChange={(country) =>
										update({ country: country ?? "" })
									}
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
												<ComboboxItem
													key={item}
													value={item}
													className={itemClass}
												>
													{item}
												</ComboboxItem>
											)}
										</ComboboxList>
									</ComboboxContent>
								</Combobox>
							</Question>
							<Question
								name="discord"
								label="Discord username"
								error={errors.discord}
								optional
							>
								<Input
									{...textField("discord")}
									maxLength={MAX_LENGTHS.discord}
									className={inputClass}
								/>
							</Question>
						</div>
						<Question
							name="experience"
							label="What would you like to help with?"
							hint="One or two sentences is plenty."
							error={errors.experience}
						>
							<Textarea
								{...textField("experience", true)}
								aria-required
								maxLength={MAX_LENGTHS.experience}
								className={`${inputClass} h-auto min-h-28 py-3`}
							/>
						</Question>
						<Question
							name="background"
							label="Any relevant experience?"
							hint="Leave this empty if you're just starting out."
							error={errors.background}
							optional
						>
							<Textarea
								{...textField("background", true)}
								maxLength={MAX_LENGTHS.background}
								className={`${inputClass} h-auto min-h-28 py-3`}
							/>
						</Question>

						{showLinks ? (
							<FieldSet className="gap-6">
								<FieldLegend className={labelClass}>
									Links to your work{" "}
									<span className="font-normal">(optional)</span>
								</FieldLegend>
								<div className="grid items-start gap-6 md:grid-cols-2">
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
										const key =
											1 + Math.max(-1, ...draft.links.map((l) => l.key));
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
									setShowLinks(true);
									requestAnimationFrame(() =>
										document.getElementById("linkedin")?.focus(),
									);
								}}
							>
								Add links to your work (optional)
							</AddButton>
						)}
					</div>
				)}

				{current === 3 && (
					<div className="flex flex-col gap-6">
						<Summary
							title="Your role"
							onEdit={() => goTo(1)}
							rows={[
								["Team", draft.team === UNDECIDED ? "" : draft.team],
								["Role", draft.role],
								["Time each week", draft.hours],
							]}
						/>
						<Summary
							title="About you"
							onEdit={() => goTo(2)}
							rows={[
								["Full name", draft.fullName],
								["Email address", draft.email],
								["Country", draft.country],
								["Discord username", draft.discord],
								["What you'd like to help with", draft.experience],
								["Relevant experience", draft.background],
								[
									"Links",
									[
										draft.linkedin && `LinkedIn: ${draft.linkedin}`,
										draft.github && `GitHub: ${draft.github}`,
										...draft.links.map((link) => link.value),
									]
										.filter(Boolean)
										.join("\n"),
								],
							]}
						/>
						<div className="mt-2 flex flex-col gap-6">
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
								application and contact me about volunteering. I can ask for
								them to be deleted at{" "}
								<a
									href={`mailto:${VOLUNTEER_CONTACT_EMAIL}`}
									className="text-dirt-color underline underline-offset-2"
								>
									{VOLUNTEER_CONTACT_EMAIL}
								</a>
								.
							</Agreement>
						</div>
						{TURNSTILE_SITE_KEY && (
							<Turnstile key={attempt} onToken={setToken} />
						)}
					</div>
				)}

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
				<div className="flex flex-col-reverse gap-4 border-t border-border pt-8 sm:flex-row sm:justify-between">
					{current > 1 && (
						<OSSButton
							variant="outline"
							icon={false}
							onClick={() => goTo(current - 1)}
							disabled={status === "sending"}
							className="w-full sm:w-fit"
						>
							<ArrowLeft size={16} aria-hidden="true" /> Back
						</OSSButton>
					)}
					<OSSButton
						type="submit"
						icon={false}
						disabled={status === "sending"}
						className="w-full disabled:cursor-wait disabled:opacity-60 sm:ml-auto sm:w-fit"
					>
						{current < LAST_STEP
							? "Continue"
							: status === "sending"
								? "Sending..."
								: "Send Application"}
					</OSSButton>
				</div>
			</form>

			<aside className="hidden lg:block">
				<div className="sticky top-28 flex flex-col gap-6 bg-primary/10 p-8">
					{draft.role && current > 1 && (
						<div>
							<h2 className="type-small text-text-primary">
								You're applying as
							</h2>
							<p className="type-card text-dirt-color">{draft.role}</p>
						</div>
					)}
					<h2 className="type-subheading text-dirt-color">After you apply</h2>
					<NextSteps />
				</div>
			</aside>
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

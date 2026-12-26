import { Link } from "@tanstack/react-router";
import { Globe, Plus, X } from "lucide-react";
import {
	type ComponentProps,
	type FormEvent,
	type ReactNode,
	useRef,
	useState,
} from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import OSSButton from "@/components/primitives/OSSButton";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Combobox,
	ComboboxCollection,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxGroup,
	ComboboxInput,
	ComboboxItem,
	ComboboxLabel,
	ComboboxList,
} from "@/components/ui/combobox";
import {
	Field,
	FieldContent,
	FieldDescription,
	FieldError,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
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
	MAX_LINK_LENGTH,
	VOLUNTEER_HOURS,
	type VolunteerErrors,
	type VolunteerField,
	validateApplication,
} from "@/lib/volunteer-application";

const DISCORD_URL = "https://discord.gg/PfqjfXxYzh";
const buttonClass =
	"bg-dirt-color text-white px-8 py-4 hover:bg-dirt-color/90 text-base w-full sm:w-fit justify-center cursor-pointer disabled:opacity-60 disabled:cursor-wait";

// The site uses square corners and needs a darker outline than the theme's.
// scroll-mt keeps a focused field clear of the sticky header.
const outlineClass = "scroll-mt-40 border-[#8a8a8a] bg-white shadow-none";
const inputClass = `${outlineClass} h-12 rounded-none px-4 font-inter text-dirt-color md:text-base`;
const comboboxClass = `${outlineClass} h-12 rounded-none [&_input]:h-full [&_input]:scroll-mt-40 [&_input]:px-4 [&_input]:font-inter [&_input]:text-dirt-color [&_input]:placeholder:text-text-primary md:[&_input]:text-base`;
const popupClass = "rounded-none font-inter";
const itemClass =
	"rounded-none py-2 text-base text-dirt-color data-highlighted:bg-dirt-color data-highlighted:text-white";
const checkClass =
	"scroll-mt-40 border-[#8a8a8a] bg-white text-dirt-color [&_svg]:fill-none data-[state=checked]:border-dirt-color";
const labelClass = "font-ibm-plex-mono text-base font-bold text-dirt-color";
const choiceClass = "font-inter text-base font-normal text-text-primary";

const ROLE_GROUPS = [
	{ value: "Undecided", items: ["Not sure yet"] },
	...VOLUNTEER_TEAMS.map((team) => ({
		value: team.name,
		items: team.roles.map((role) => role.title),
	})),
];

function describe(name: string, error?: string, hint?: boolean) {
	return {
		id: name,
		"aria-invalid": Boolean(error),
		"aria-describedby":
			[hint && `${name}-hint`, error && `${name}-error`]
				.filter(Boolean)
				.join(" ") || undefined,
	};
}

function Question({
	name,
	label,
	hint,
	error,
	optional,
	children,
}: {
	name: VolunteerField;
	label: string;
	hint?: string;
	error?: string;
	optional?: boolean;
	children: ReactNode;
}) {
	return (
		<Field data-invalid={Boolean(error)}>
			<FieldLabel htmlFor={name} className={labelClass}>
				<span>
					{label}
					{optional && <span className="font-normal"> (optional)</span>}
				</span>
			</FieldLabel>
			{hint && (
				<FieldDescription
					id={`${name}-hint`}
					className="font-inter text-text-primary"
				>
					{hint}
				</FieldDescription>
			)}
			{children}
			<FieldError id={`${name}-error`} className="font-inter text-red-700">
				{error}
			</FieldError>
		</Field>
	);
}

function Agreement({
	name,
	error,
	checked,
	onChange,
	children,
}: {
	name: VolunteerField;
	error?: string;
	checked: boolean;
	onChange: (checked: boolean) => void;
	children: ReactNode;
}) {
	return (
		<Field orientation="horizontal" data-invalid={Boolean(error)}>
			<Checkbox
				{...describe(name, error)}
				aria-required
				checked={checked}
				onCheckedChange={(next) => onChange(next === true)}
				className={`${checkClass} mt-1 rounded-none data-[state=checked]:bg-dirt-color data-[state=checked]:text-white`}
			/>
			<FieldContent>
				<FieldLabel
					htmlFor={name}
					className={`${choiceClass} block leading-normal`}
				>
					{children}
				</FieldLabel>
				<FieldError id={`${name}-error`} className="font-inter text-red-700">
					{error}
				</FieldError>
			</FieldContent>
		</Field>
	);
}

function Section({
	number,
	title,
	hint,
	children,
}: {
	number: number;
	title: string;
	hint?: string;
	children: ReactNode;
}) {
	return (
		<section
			aria-labelledby={`section-${number}`}
			className="bg-white border border-[#E5E5E5] p-6 md:p-8 flex flex-col gap-6"
		>
			<div className="flex gap-4 items-start">
				<span
					aria-hidden="true"
					className="bg-dirt-color text-white font-ibm-plex-mono font-bold size-9 shrink-0 grid place-content-center"
				>
					{number}
				</span>
				<div>
					<h2
						id={`section-${number}`}
						className="font-ibm-plex-mono text-2xl font-medium text-dirt-color"
					>
						{title}
					</h2>
					{hint && <p className="font-inter text-text-primary mt-1">{hint}</p>}
				</div>
			</div>
			{children}
		</section>
	);
}

function LinkInput({
	icon,
	children,
	...props
}: ComponentProps<"input"> & { icon: ReactNode }) {
	return (
		<InputGroup className={`${outlineClass} h-12 rounded-none`}>
			<InputGroupAddon className="text-dirt-color [&>svg]:size-5">
				{icon}
			</InputGroupAddon>
			<InputGroupInput
				inputMode="url"
				autoCapitalize="none"
				spellCheck={false}
				maxLength={MAX_LINK_LENGTH}
				className="h-full scroll-mt-40 font-inter text-dirt-color placeholder:text-text-primary md:text-base"
				{...props}
			/>
			{children}
		</InputGroup>
	);
}

export default function ApplicationForm() {
	const [id] = useState(() => crypto.randomUUID());
	const [errors, setErrors] = useState<VolunteerErrors>({});
	const [failure, setFailure] = useState("");
	const [status, setStatus] = useState<"editing" | "sending" | "sent">(
		"editing",
	);
	const [country, setCountry] = useState<string | null>(null);
	const [role, setRole] = useState<string | null>(null);
	const [hours, setHours] = useState("");
	const [adult, setAdult] = useState(false);
	const [consent, setConsent] = useState(false);
	const [links, setLinks] = useState<{ key: number; value: string }[]>([]);
	const nextLinkKey = useRef(0);
	const addLinkButton = useRef<HTMLButtonElement>(null);

	function clearError(field: string) {
		setErrors((current) => ({ ...current, [field]: undefined }));
	}

	/** Saves an answer and removes its error message. */
	function answer<T>(field: VolunteerField, save: (value: T) => void) {
		return (value: T) => {
			save(value);
			clearError(field);
		};
	}

	function addLink() {
		setLinks([...links, { key: nextLinkKey.current++, value: "" }]);
	}

	function removeLink(key: number) {
		setLinks(links.filter((link) => link.key !== key));
		// The links after this one are renumbered, so their errors no longer match.
		setErrors(
			(current) =>
				Object.fromEntries(
					Object.entries(current).filter(([field]) => !/^link-/.test(field)),
				) as VolunteerErrors,
		);
		addLinkButton.current?.focus();
	}

	function showErrors(next: VolunteerErrors) {
		setErrors(next);
		// Each field name is also its control's id. Focus the first in page order.
		const first = Object.keys(next)
			.map((field) => document.getElementById(field))
			.filter((element) => element !== null)
			.sort((a, b) =>
				a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
					? -1
					: 1,
			)[0];
		first?.focus();
	}

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (status === "sending") return;
		const input = {
			...Object.fromEntries(new FormData(event.currentTarget)),
			id,
			country,
			role,
			hours,
			links: links.map((link) => link.value),
			adult,
			consent,
		};
		setFailure("");
		const result = validateApplication(input);
		if (!result.ok) return showErrors(result.errors);
		setErrors({});
		setStatus("sending");

		try {
			const response = await fetch("/api/volunteer", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(input),
				signal: AbortSignal.timeout(30_000),
			});
			const body = (await response.json()) as {
				ok?: boolean;
				errors?: VolunteerErrors;
			};
			if (response.ok && body.ok === true) return setStatus("sent");
			setStatus("editing");
			if (body.errors) return showErrors(body.errors);
		} catch {
			setStatus("editing");
		}
		setFailure(
			`We couldn't save your application. Your answers are still here, so please try again. If it keeps failing, email ${VOLUNTEER_CONTACT_EMAIL}.`,
		);
	}

	if (status === "sent") {
		return (
			<div
				role="status"
				className="bg-white border border-[#E5E5E5] p-8 md:p-12 flex flex-col gap-4 max-w-2xl"
			>
				<h2 className="font-ibm-plex-mono text-3xl md:text-4xl font-medium text-dirt-color">
					Application received
				</h2>
				<p className="font-inter text-lg text-text-primary">
					Thanks for applying. We'll review your application and reply by email.
					In the meantime, say hello on Discord.
				</p>
				<OSSButton
					href={DISCORD_URL}
					rel="noopener noreferrer"
					className={buttonClass}
				>
					Join Discord
				</OSSButton>
			</div>
		);
	}

	return (
		<div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] xl:gap-16">
			<form
				onSubmit={submit}
				onChange={(event) => {
					const { name } = event.target as unknown as HTMLInputElement;
					if (name) clearError(name);
				}}
				noValidate
				className="flex flex-col gap-6"
			>
				<Section number={1} title="About you">
					<div className="grid gap-6 md:grid-cols-2 items-start">
						<Question name="fullName" label="Full name" error={errors.fullName}>
							<Input
								{...describe("fullName", errors.fullName)}
								name="fullName"
								aria-required
								autoComplete="name"
								maxLength={MAX_LENGTHS.fullName}
								className={inputClass}
							/>
						</Question>
						<Question name="email" label="Email address" error={errors.email}>
							<Input
								{...describe("email", errors.email)}
								name="email"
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
								value={country}
								onValueChange={answer("country", setCountry)}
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
								{...describe("discord", errors.discord)}
								name="discord"
								maxLength={MAX_LENGTHS.discord}
								className={inputClass}
							/>
						</Question>
					</div>
				</Section>

				<Section number={2} title="How you'd like to help">
					<Question
						name="role"
						label="Which role interests you most?"
						error={errors.role}
					>
						<Combobox
							items={ROLE_GROUPS}
							filter={matchesWords}
							value={role}
							onValueChange={answer("role", setRole)}
						>
							<ComboboxInput
								{...describe("role", errors.role)}
								aria-required
								placeholder="Search roles"
								className={comboboxClass}
							/>
							<ComboboxContent className={popupClass}>
								<ComboboxEmpty>No matching role.</ComboboxEmpty>
								<ComboboxList>
									{(group: (typeof ROLE_GROUPS)[number]) => (
										<ComboboxGroup key={group.value} items={group.items}>
											<ComboboxLabel className="text-sm text-text-primary">
												{group.value}
											</ComboboxLabel>
											<ComboboxCollection>
												{(item: string) => (
													<ComboboxItem
														key={item}
														value={item}
														className={itemClass}
													>
														{item}
													</ComboboxItem>
												)}
											</ComboboxCollection>
										</ComboboxGroup>
									)}
								</ComboboxList>
							</ComboboxContent>
						</Combobox>
					</Question>
					<FieldSet className="gap-3">
						<FieldLegend id="hours-label" className={labelClass}>
							How many hours can you give each week?
						</FieldLegend>
						<RadioGroup
							value={hours}
							onValueChange={answer("hours", setHours)}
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
										className={`flex items-center gap-3 border p-4 font-inter text-dirt-color cursor-pointer transition-colors hover:bg-dirt-color/5 has-data-[state=checked]:border-dirt-color has-data-[state=checked]:bg-dirt-color/10 ${errors.hours ? "border-red-700" : "border-[#8a8a8a]"}`}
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
					<Question
						name="experience"
						label="What would you like to help with, and what relevant experience do you have?"
						hint="Two or three sentences is plenty. Beginners are welcome."
						error={errors.experience}
					>
						<Textarea
							{...describe("experience", errors.experience, true)}
							name="experience"
							aria-required
							maxLength={MAX_LENGTHS.experience}
							className={`${inputClass} h-auto min-h-36 py-3`}
						/>
					</Question>
				</Section>

				<Section
					number={3}
					title="Your links"
					hint="All optional. Share anything that shows your work."
				>
					<div className="grid gap-6 md:grid-cols-2 items-start">
						<Question name="linkedin" label="LinkedIn" error={errors.linkedin}>
							<LinkInput
								{...describe("linkedin", errors.linkedin)}
								name="linkedin"
								icon={<FaLinkedin aria-hidden="true" />}
								placeholder="Username or profile link"
							/>
						</Question>
						<Question name="github" label="GitHub" error={errors.github}>
							<LinkInput
								{...describe("github", errors.github)}
								name="github"
								icon={<FaGithub aria-hidden="true" />}
								placeholder="Username or profile link"
							/>
						</Question>
					</div>
					{links.map((link, index) => {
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
									// Added by the button, so move the person straight to it.
									autoFocus
									value={link.value}
									onChange={(event) =>
										setLinks(
											links.map((other) =>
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
											onClick={() => removeLink(link.key)}
											className="rounded-none text-dirt-color hover:bg-dirt-color hover:text-white"
										>
											<X />
										</Button>
									</InputGroupAddon>
								</LinkInput>
							</Question>
						);
					})}
					<Button
						ref={addLinkButton}
						type="button"
						variant="outline"
						// Stays focusable at the limit, so removing a link can return here.
						aria-disabled={links.length >= MAX_EXTRA_LINKS}
						onClick={() => links.length < MAX_EXTRA_LINKS && addLink()}
						className="w-full h-12 rounded-none border-dashed border-dirt-color bg-transparent shadow-none font-ibm-plex-mono font-bold text-dirt-color hover:bg-dirt-color/5 hover:text-dirt-color aria-disabled:opacity-60 aria-disabled:cursor-not-allowed"
					>
						{links.length < MAX_EXTRA_LINKS ? (
							<>
								<Plus /> Add another link
							</>
						) : (
							`That's the most you can add (${MAX_EXTRA_LINKS})`
						)}
					</Button>
				</Section>

				<Section number={4} title="Before you send">
					<Agreement
						name="adult"
						error={errors.adult}
						checked={adult}
						onChange={answer("adult", setAdult)}
					>
						I am 18 or older.
					</Agreement>
					<Agreement
						name="consent"
						error={errors.consent}
						checked={consent}
						onChange={answer("consent", setConsent)}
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
							className="font-inter text-red-700 border border-red-700 p-4"
						>
							{failure}
						</p>
					)}
					<OSSButton
						type="submit"
						icon={false}
						disabled={status === "sending"}
						className={buttonClass}
					>
						{status === "sending" ? "Sending..." : "Send Application"}
					</OSSButton>
				</Section>
			</form>

			<aside className="order-first lg:order-none">
				<div className="lg:sticky lg:top-28 bg-primary/10 p-6 md:p-8 flex flex-col gap-6">
					<p className="font-inter text-text-primary">
						This takes about two minutes. Not sure which role fits?{" "}
						<Link
							to="/volunteer"
							className="text-dirt-color underline underline-offset-2"
						>
							Read about the roles
						</Link>
						.
					</p>
					<div className="hidden lg:flex flex-col gap-4">
						<h2 className="font-ibm-plex-mono text-xl font-medium text-dirt-color">
							After you apply
						</h2>
						{VOLUNTEER_STEPS.slice(1).map((step) => (
							<div key={step.title}>
								<h3 className="font-ibm-plex-mono font-bold text-dirt-color">
									{step.title}
								</h3>
								<p className="font-inter text-text-primary">
									{step.description}
								</p>
							</div>
						))}
					</div>
				</div>
			</aside>
		</div>
	);
}

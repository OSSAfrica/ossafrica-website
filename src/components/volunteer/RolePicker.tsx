import {
	Calendar,
	Code,
	Handshake,
	type LucideIcon,
	MessagesSquare,
	Palette,
	ShieldCheck,
} from "lucide-react";
import { useRef } from "react";
import { cardClass, IconBox } from "@/components/primitives/Card";
import { FieldError } from "@/components/ui/field";
import { VOLUNTEER_TEAMS } from "@/data/volunteer";
import { cn } from "@/lib/utils";
import { UNDECIDED } from "@/lib/volunteer-draft";
import { labelClass } from "./fields";

const TEAM_ICONS: Record<string, LucideIcon> = {
	Events: Calendar,
	Community: MessagesSquare,
	"Projects & Engineering": Code,
	Security: ShieldCheck,
	"Content & Design": Palette,
	"Partnerships & Operations": Handshake,
};

const choiceCard =
	"cursor-pointer transition-shadow hover:shadow-lg has-checked:border-dirt-color has-checked:ring-2 has-checked:ring-dirt-color has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-primary-strong";

/** Pick a team, then one of its roles. */
export default function RolePicker({
	team,
	role,
	error,
	onChange,
}: {
	team: string;
	role: string;
	error?: string;
	onChange: (team: string, role: string) => void;
}) {
	const roles = useRef<HTMLFieldSetElement>(null);
	const chosen = VOLUNTEER_TEAMS.find((option) => option.name === team);

	function pickTeam(name: string) {
		onChange(name, name === UNDECIDED ? UNDECIDED : "");
		// The roles open below the teams, which can be off a phone's screen.
		requestAnimationFrame(() =>
			roles.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
		);
	}

	// The error message sends people to the element whose id is "role".
	const radio = (name: string, id: string | undefined) => ({
		type: "radio",
		name,
		id,
		className: "sr-only",
		"aria-describedby": error ? "role-error" : undefined,
	});

	return (
		<div className="flex flex-col gap-8">
			<fieldset>
				<legend className={cn(labelClass, "mb-4")}>
					Which team would you like to join?
				</legend>
				<div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
					{VOLUNTEER_TEAMS.map(({ name, roles }, index) => {
						const Icon = TEAM_ICONS[name] ?? Handshake;
						return (
							<label
								key={name}
								className={cn(
									cardClass,
									choiceCard,
									"scroll-mt-40 gap-3 p-4 md:p-6 [--card-art-scale:0.65]",
								)}
							>
								<input
									{...radio(
										"team",
										index === 0 && !chosen ? "role" : undefined,
									)}
									checked={team === name}
									onChange={() => pickTeam(name)}
								/>
								<IconBox>
									<Icon aria-hidden="true" />
								</IconBox>
								<span className="type-card text-dirt-color">{name}</span>
								<span className="type-small text-text-primary">
									{roles.length} roles
								</span>
							</label>
						);
					})}
					<label
						className={cn(
							cardClass,
							choiceCard,
							"col-span-full gap-1 p-4 md:p-6 [--card-art-scale:0.65]",
						)}
					>
						<input
							{...radio("team", undefined)}
							checked={team === UNDECIDED}
							onChange={() => pickTeam(UNDECIDED)}
						/>
						<span className="type-card text-dirt-color">I'm not sure yet</span>
						<span className="type-body text-text-primary">
							That's fine. We'll help you find a good fit.
						</span>
					</label>
				</div>
			</fieldset>

			{chosen && (
				<fieldset
					ref={roles}
					className="scroll-mt-28 scroll-mb-28 motion-safe:animate-in motion-safe:fade-in"
				>
					<legend className={cn(labelClass, "mb-4")}>
						Which {chosen.name} role interests you most?
					</legend>
					<div className="grid gap-4 md:grid-cols-2">
						{chosen.roles.map(({ title, description }, index) => (
							<label
								key={title}
								className={cn(
									"relative flex flex-col gap-1 border border-field-border bg-white p-4 md:p-6",
									"has-checked:bg-primary-soft",
									choiceCard,
								)}
							>
								<input
									{...radio("role-choice", index === 0 ? "role" : undefined)}
									checked={role === title}
									onChange={() => onChange(team, title)}
								/>
								<span className="type-card text-dirt-color">{title}</span>
								<span className="type-body text-text-primary">
									{description}
								</span>
							</label>
						))}
					</div>
				</fieldset>
			)}
			<FieldError id="role-error" className="font-inter text-red-700">
				{error}
			</FieldError>
		</div>
	);
}

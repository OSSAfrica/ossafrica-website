import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Field,
	FieldContent,
	FieldDescription,
	FieldError,
	FieldLabel,
} from "@/components/ui/field";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import {
	MAX_LINK_LENGTH,
	type VolunteerField,
} from "@/lib/volunteer-application";

// The site uses square corners and needs a darker outline than the theme's.
// scroll-mt keeps a focused field clear of the sticky header.
export const outlineClass =
	"scroll-mt-40 border-field-border bg-white shadow-none";
export const inputClass = `${outlineClass} h-12 rounded-none px-4 font-inter text-dirt-color md:text-base`;
export const comboboxClass = `${outlineClass} h-12 rounded-none [&_input]:h-full [&_input]:scroll-mt-40 [&_input]:px-4 [&_input]:font-inter [&_input]:text-dirt-color [&_input]:placeholder:text-text-primary md:[&_input]:text-base`;
export const popupClass = "rounded-none font-inter";
export const itemClass =
	"rounded-none py-2 text-base text-dirt-color data-highlighted:bg-dirt-color data-highlighted:text-white";
export const checkClass =
	"scroll-mt-40 border-field-border bg-white text-dirt-color [&_svg]:fill-none data-[state=checked]:border-dirt-color";
export const labelClass =
	"font-ibm-plex-mono text-base font-bold text-dirt-color";
export const choiceClass = "font-inter text-base font-normal text-text-primary";

export function describe(name: string, error?: string, hint?: boolean) {
	return {
		id: name,
		"aria-invalid": Boolean(error),
		"aria-describedby":
			[hint && `${name}-hint`, error && `${name}-error`]
				.filter(Boolean)
				.join(" ") || undefined,
	};
}

export function Question({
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

export function Agreement({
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

/** The browser's own dropdown, which phones show as a full-size list. */
export function SelectInput(props: ComponentProps<"select">) {
	return (
		<div className="relative">
			<select
				className={`${outlineClass} h-12 w-full cursor-pointer appearance-none rounded-none border pr-12 pl-4 font-inter text-base text-dirt-color outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive`}
				{...props}
			/>
			<ChevronDown
				size={16}
				aria-hidden="true"
				className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-text-primary"
			/>
		</div>
	);
}

export function LinkInput({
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

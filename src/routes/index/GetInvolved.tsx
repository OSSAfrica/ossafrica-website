import LinkList from "@/components/primitives/LinkList";
import Section from "@/components/primitives/Section";

const WAYS = [
	{
		to: "/projects",
		title: "Contribute to a project",
		description:
			"Pick an open source project, then fix a bug, improve the docs, or review a pull request. You don't need to apply.",
	},
	{
		to: "/volunteer",
		title: "Volunteer for a role",
		description:
			"Join one of our teams and help run events, support members, or create content.",
	},
	{
		to: "/community",
		title: "Join the community",
		description:
			"Meet developers, security researchers, and open source enthusiasts across Africa.",
	},
];

export default function GetInvolved() {
	return (
		<Section
			title="Get Involved"
			description="There are many ways to be part of OSSAfrica. Find the one that fits you."
			tone="dark"
		>
			<LinkList items={WAYS} tone="dark" />
		</Section>
	);
}

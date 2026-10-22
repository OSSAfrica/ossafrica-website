export type EventStatus = "Upcoming" | "Ongoing" | "Past";

export interface Event {
	id: string;
	slug: string;
	title: string;
	date: string;
	/** ISO timestamp with timezone; registration closes at this instant. */
	ends_at: string;
	time: string;
	venue: string;
	status: EventStatus;
	image: string;
	description?: string;
	agenda?: { time: string; title: string }[];
	registration_link?: string;
}

export const EVENTS_DATA: Event[] = [
	{
		id: "1",
		slug: "advancing-open-source-security-in-africa",
		title: "Advancing Open Source Security in Africa",
		date: "Mar 27, 2026",
		ends_at: "2026-03-27T21:00:00Z",
		time: "08:00 PM GMT",
		venue: "Online",
		status: "Past",
		image: "/events/advancing-security.png",
		description:
			"<p>Join us for the first OSSAfrica virtual event, “Advancing Open Source Security in Africa: " +
			"OpenSSF and OSSAfrica.” This session will introduce the foundations of open source and " +
			"open source security, why they matter in today’s technology ecosystem, and how communities " +
			"across Africa can meaningfully participate in shaping the future of secure software.</p>" +
			"<p class='mt-1.5'>Hosted by OSSAfrica in collaboration with members of the Open Source Security Foundation " +
			"(OpenSSF) and the broader open source community, the discussion will explore the benefits " +
			"of open source, current trends in open source security, and the opportunities available for " +
			"developers, students, organizations, and institutions to get involved.</p>" +
			"<p class='mt-1.5'>Through a panel conversation with experienced contributors and leaders in the open source " +
			"security ecosystem, attendees will gain practical insights into how open collaboration " +
			"strengthens software security and how African communities can play an active role in the " +
			"global open source movement.</p>",
		agenda: [
			{ time: "08:00 PM", title: "Opening Ceremony" },
			{ time: "08:10 PM", title: "Discussion: Open Source as Infrastructure" },
			{ time: "08:40 PM", title: "Q&A Session" },
			{ time: "09:00 PM", title: "Closing Remarks" },
		],
		registration_link: "https://luma.com/0fxgi2da",
	},
];

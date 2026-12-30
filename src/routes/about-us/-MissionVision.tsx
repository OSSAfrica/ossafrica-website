import type { ReactNode } from "react";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";

/** A statement beside a strip of the woven band. */
function Statement({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<div className="group flex border border-border bg-primary-soft">
			<div aria-hidden="true" className="woven-band w-8 shrink-0 lg:w-10" />
			<div className="flex flex-col gap-6 p-6 md:p-8 lg:p-12">
				<h2 className="type-heading text-dirt-color">
					Our <Highlight>{title}</Highlight>
				</h2>
				<p className="type-lead text-pretty text-text-primary">{children}</p>
			</div>
		</div>
	);
}

export default function MissionVision() {
	return (
		<section className="section pt-0">
			<Container className="grid grid-cols-1 gap-6 lg:grid-cols-2">
				<Statement title="Mission">
					To build a safer, more collaborative open source ecosystem across
					Africa by empowering individuals and communities with the knowledge,
					tools, and connections they need to contribute meaningfully to global
					open source security.
				</Statement>
				<Statement title="Vision">
					A future where Africa is not just a consumer of open source technology
					but an active, secure, and influential contributor to it and an
					ecosystem where the next generation of African developers build with
					confidence, collaboration, and security at the core.
				</Statement>
			</Container>
		</section>
	);
}

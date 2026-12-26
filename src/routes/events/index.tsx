import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import PageHeader from "@/components/shared/PageHeader";
import { EventGrid } from "@/routes/index/Events";

export const Route = createFileRoute("/events/")({
  component: EventsPage,
});

function EventsPage() {
  return (
    <div>
      <PageHeader
        title={
          <>
						<Highlight>Community</Highlight> Events
          </>
        }
      />

      <section className="section bg-secondary">
        <Container>
          <p className="type-lead mb-12 max-w-2xl text-white/85">
            Ongoing and upcoming open source and security events our community is
            building across Africa.
          </p>
          <EventGrid/>
        </Container>
      </section>
    </div>
  );
}

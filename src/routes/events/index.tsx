import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/primitives/Container";
import PageHeader from "@/components/shared/PageHeader";
import { EventCard, EVENTS_DATA } from "@/routes/index/Events";

export const Route = createFileRoute("/events/")({
  component: EventsPage,
});

function EventsPage() {
  return (
    <div>
      <PageHeader
        className="md:px-6 lg:px-12"
        title={
          <>
						<span className="bg-dirt-color text-white px-3 py-1 inline-block mr-3">
							Community
						</span>
            <span className="text-dirt-color">Events</span>
          </>
        }
      />

      <section className="bg-secondary py-16 md:py-24 md:px-6 lg:px-12">
        <Container>
          <p className="font-inter text-lg text-footer-ossafrica opacity-80 mb-12 max-w-2xl">
            Ongoing and upcoming open source & security events our community is
            building across Africa.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EVENTS_DATA.map((event) => (
              <EventCard key={event.id} event={event}/>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

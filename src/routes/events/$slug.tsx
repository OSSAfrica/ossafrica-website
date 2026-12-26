import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock, MapPin } from "lucide-react";
import Card from "@/components/primitives/Card";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";
import PageHeader from "@/components/shared/PageHeader";
import { DISCORD_URL } from "@/data/community";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { eventStatus } from "@/lib/events";
import { EVENTS_DATA, EventStatusBadge } from "@/routes/index/Events";

export const Route = createFileRoute("/events/$slug")({
  loader: ({ params }) => {
    const event = EVENTS_DATA.find((e) => e.slug === params.slug);
    if (!event) throw notFound();
    return event;
  },
  component: EventDetail,
});

/** The description is Markdown written in the admin. Raw HTML isn't rendered. */
function EventDescription({ markdown }: { markdown: string }) {
  return (
    <div className="type-body max-w-3xl text-text-primary [&_p+p]:mt-4 [&_a]:text-primary-strong [&_a]:underline [&_ul]:list-disc [&_ol]:list-decimal [&_li]:ml-5 [&_h2]:mt-8 [&_h2]:font-ibm-plex-mono [&_h2]:text-2xl [&_h2]:font-medium [&_h3]:mt-6 [&_h3]:font-ibm-plex-mono [&_h3]:text-lg [&_h3]:font-semibold">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </div>
  );
}

function EventDetail() {
  const event = Route.useLoaderData();
  const status = eventStatus(event);
  const ended = status === "Past";

  return (
    <div>
      <PageHeader
        title={event.title}
      />

      <section className="section">
        <Container>
          <Link
            to="/events"
            className="-mt-3 mb-9 inline-flex min-h-11 items-center gap-2 font-ibm-plex-mono text-sm text-primary-strong hover:underline"
          >
            <ArrowLeft size={16}/>
            Back to Events
          </Link>

          <div className="flex flex-col lg:flex-row gap-16">
            {/* Main */}
            <div className="flex-1 flex flex-col gap-8">
              <img
                src={event.image}
                alt={event.image_alt}
                className="max-h-160 w-full bg-secondary object-contain"
              />
              <EventStatusBadge status={status}/>

              <div>
                <h2
                  className="type-heading text-dirt-color mb-4">
                  About This <Highlight>Event</Highlight>
                </h2>
                <EventDescription
                  markdown={event.description || "More details coming soon."}
                />
              </div>

              {/* Agenda */}
              {event.agenda && event.agenda.length > 0 && (
                <div>
                  <h3 className="type-subheading text-dirt-color mb-4">
                    Agenda
                  </h3>
                  <div className="flex flex-col divide-y divide-border">
                    {event.agenda.map((item) => (
                      <div key={item.time} className="flex gap-6 py-4">
												<span
                          className="font-ibm-plex-mono text-sm text-primary-strong w-24 shrink-0 pt-0.5">
													{item.time}
												</span>
                        <span className="type-body text-text-primary">
													{item.title}
												</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:w-80 flex flex-col gap-6">
              <div className="bg-secondary text-white p-6 md:p-8 flex flex-col gap-6">
                <h3 className="type-card">
                  Event Details
                </h3>
                <div className="flex items-start gap-3">
                  <Clock size={18} className="opacity-80 mt-0.5 shrink-0"/>
                  <div>
                    <p className="font-ibm-plex-mono font-semibold">
                      {event.date}
                    </p>
                    <p className="type-small text-white/85">
                      {event.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="opacity-80 mt-0.5 shrink-0"/>
                  <p className="type-small">
                    {event.map_url ? (
                      <a
                        href={event.map_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-2 hover:opacity-80"
                      >
                        {event.venue}
                      </a>
                    ) : (
                      event.venue
                    )}
                  </p>
                </div>
                {!ended && <OSSButton
                  href={event.registration_link ?? DISCORD_URL}
                  icon={false}
                  variant="light" size="small"
                  className="w-full"
                >
                  {event.registration_link ? "Register" : "Register Interest"}
                </OSSButton>}
              </div>

              <Card>
                <h3
                  className="type-card text-dirt-color">
                  Share This Event
                </h3>
                <p className="type-body text-text-primary">
                  Help spread the word and grow the community.
                </p>
                <OSSButton
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${event.title} - ${event.date} at ${event.venue}`)}`}
                  variant="outline" size="small"
                >
                  Share on X
                </OSSButton>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

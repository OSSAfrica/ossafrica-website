import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock, MapPin } from "lucide-react";
import Container from "@/components/primitives/Container";
import OSSButton from "@/components/primitives/OSSButton";
import PageHeader from "@/components/shared/PageHeader";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { eventStatus } from "@/lib/events";
import { cn } from "@/lib/utils";
import { EVENTS_DATA, getStatusColor } from "@/routes/index/Events";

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
    <div className="font-inter text-lg text-text-primary leading-relaxed [&_p+p]:mt-1.5 [&_a]:text-primary [&_a]:underline [&_ul]:list-disc [&_ol]:list-decimal [&_li]:ml-5 [&_h2]:font-ibm-plex-mono [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-6 [&_h3]:font-bold [&_h3]:mt-4">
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
        className="md:px-6 lg:px-12"
        title={<span className="text-dirt-color">{event.title}</span>}
      />

      <section className="py-16 md:py-24 md:px-6 lg:px-12">
        <Container>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 font-ibm-plex-mono text-sm text-primary mb-12 hover:underline"
          >
            <ArrowLeft size={16}/>
            Back to Events
          </Link>

          <div className="flex flex-col lg:flex-row gap-16">
            {/* Main */}
            <div className="flex-1 flex flex-col gap-8">
              <div className="relative w-full h-72 md:h-96 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.image_alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"/>
                <span
                  className={cn(
                    "absolute top-5 left-5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white font-ibm-plex-mono flex items-center gap-2",
                    getStatusColor(status),
                  )}
                >
									{status === "Ongoing" && (
                    <span className="relative flex h-2 w-2 mr-1">
											<span
                        className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-500 opacity-75"/>
											<span className="relative inline-flex rounded-full h-2 w-2 bg-success-500"/>
										</span>
                  )}
                  {status}
								</span>
              </div>

              <div>
                <h2
                  className="font-ibm-plex-mono text-3xl md:text-4xl font-bold text-dirt-color mb-4">
                  About This Event
                </h2>
                <EventDescription
                  markdown={event.description || "More details coming soon."}
                />
              </div>

              {/* Agenda */}
              {event.agenda && event.agenda.length > 0 && (
                <div>
                  <h3 className="font-ibm-plex-mono text-xl font-bold text-dirt-color mb-6">
                    Agenda
                  </h3>
                  <div className="flex flex-col divide-y divide-border">
                    {event.agenda.map((item) => (
                      <div key={item.time} className="flex gap-6 py-4">
												<span
                          className="font-ibm-plex-mono text-sm text-primary w-24 shrink-0 pt-0.5">
													{item.time}
												</span>
                        <span className="font-inter text-text-primary">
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
              <div className="bg-secondary text-white p-8 flex flex-col gap-6">
                <h3 className="font-ibm-plex-mono text-lg font-bold tracking-widest uppercase">
                  Event Details
                </h3>
                <div className="flex items-start gap-3">
                  <Clock size={18} className="opacity-60 mt-0.5 shrink-0"/>
                  <div>
                    <p className="font-ibm-plex-mono font-semibold">
                      {event.date}
                    </p>
                    <p className="font-inter text-sm opacity-70">
                      {event.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="opacity-60 mt-0.5 shrink-0"/>
                  <p className="font-inter text-sm opacity-90">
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
                  href={event.registration_link ?? "https://discord.gg/PfqjfXxYzh"}
                  icon={false}
                  className="bg-white text-dirt-color px-5 py-3 hover:bg-primary hover:text-white justify-center mt-2"
                >
                  {event.registration_link ? "Register" : "Register Interest"}
                </OSSButton>}
              </div>

              <div className="border border-[#E5E5E5] p-8">
                <h3
                  className="font-ibm-plex-mono text-base font-bold text-dirt-color mb-4 tracking-widest uppercase">
                  Share This Event
                </h3>
                <p className="font-inter text-sm text-text-primary leading-relaxed mb-5">
                  Help spread the word and grow the community.
                </p>
                <OSSButton
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${event.title} - ${event.date} at ${event.venue}`)}`}
                  className="text-primary border border-primary px-4 py-2 hover:bg-primary hover:text-white text-sm"
                >
                  Share on X
                </OSSButton>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

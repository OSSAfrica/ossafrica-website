import Container from "@/components/primitives/Container";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";


export default function Events() {
    return (
        <section className="bg-secondary py-24 text-white overflow-hidden">
            <Container>
                <h2 className="font-ibm-plex-mono bg-footer-ossafrica text-secondary px-3 py-1 inline-block mt-2 text-5xl md:text-6xl font-medium leading-tight">Events</h2>
                <div className="flex flex-col gap-2 items-start justify-between md:flex-row lg:items-center mt-5">
                                    <p className="text-footer-ossafrica font-inter text-lg md:max-w-[60%]">
                                        Ongoing and Upcoming Open Source & Security Events
                                    </p>
                                    <Link
                                        to={"/"}
                                        className="text-secondary bg-white font-bold font-ibm-plex-mono border-primary border px-4 py-2 flex items-center gap-2"
                                    >
                                        See More
                                        <ArrowUpRight size={20} />
                                    </Link>
                                </div>
<div className="event-cards">
                </div>
            </Container>
        </section>
    );
}

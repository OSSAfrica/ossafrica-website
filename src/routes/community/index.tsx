import { createFileRoute } from "@tanstack/react-router";
import { Code2, GitPullRequest, HandHeart, MessageCircle, Users } from "lucide-react";
import type React from "react";
import { FaWhatsapp } from "react-icons/fa";
import Container from "@/components/primitives/Container";
import OSSButton from "@/components/primitives/OSSButton";
import PageHeader from "@/components/shared/PageHeader";

export const Route = createFileRoute("/community/")({
  component: CommunityPage,
});

type WayToJoin =
  | {
  Icon: React.ElementType;
  title: string;
  description: string;
  label: string;
  href: string;
  to?: never;
}
  | {
  Icon: React.ElementType;
  title: string;
  description: string;
  label: string;
  to: string;
  href?: never;
};

const WAYS_TO_JOIN: WayToJoin[] = [
  {
    Icon: MessageCircle,
    title: "Join the Discord",
    description:
      "Connect with developers, security researchers, and open source enthusiasts across Africa in real time.",
    href: "https://discord.gg/PfqjfXxYzh",
    label: "Join Discord",
  },
  {
    Icon: FaWhatsapp,
    title: "Join the WhatsApp Community",
    description:
      "Stay connected on WhatsApp - get announcements, share opportunities, and chat with members across Africa.",
    href: "https://chat.whatsapp.com/JebLoR0Me5gGurkr9yDEVJ",
    label: "Join WhatsApp",
  },
  {
    Icon: GitPullRequest,
    title: "Contribute to Projects",
    description:
      "Pick up an issue, review a PR, or start a new project. All skill levels welcome.",
    to: "/projects",
    label: "Browse Projects",
  },
  {
    Icon: Users,
    title: "Attend Events",
    description:
      "Join meetups, hackathons, and workshops happening across the continent.",
    to: "/events",
    label: "See Events",
  },
  {
    Icon: Code2,
    title: "Mentor or Be Mentored",
    description:
      "Share your expertise or find a guide. Our mentorship programme connects experience with ambition.",
    href: "https://discord.gg/PfqjfXxYzh",
    label: "Get Involved",
  },
  {
    Icon: HandHeart,
    title: "Volunteer With Us",
    description:
      "Help run events, support members, or work on projects. There are roles for developers and non-developers.",
    to: "/volunteer",
    label: "See Roles",
  },
];

function CommunityPage() {
  return (
    <div>
      <PageHeader
        className="md:px-6 lg:px-12"
        title={
          <>
            <span className="text-dirt-color">Our </span>
            <span className="bg-dirt-color text-white px-3 py-1 inline-block mt-2">
							Community
						</span>
          </>
        }
      />

      {/* Get Involved */}
      <section className="py-16 md:py-24 md:px-6 lg:px-12">
        <Container>
          <h2 className="font-ibm-plex-mono text-4xl md:text-5xl font-medium text-dirt-color mb-4">
            Get Involved
          </h2>
          <p className="font-inter text-lg text-text-primary mb-12 max-w-2xl">
            There are many ways to be part of OSSAfrica - Find the one that fits
            you.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WAYS_TO_JOIN.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-[#E5E5E5] p-8 flex flex-col gap-4"
              >
                <div className="bg-primary/10 p-3 w-fit">
                  <item.Icon className="text-primary" size={28}/>
                </div>
                <h3 className="font-ibm-plex-mono text-xl font-bold text-dirt-color">
                  {item.title}
                </h3>
                <p className="font-inter text-sm text-[#666666] leading-relaxed flex-1">
                  {item.description}
                </p>
                {item.href ? (
                  <OSSButton
                    href={item.href}
                    className="text-primary border border-primary px-4 py-2 hover:bg-primary hover:text-white text-sm w-fit mt-2"
                  >
                    {item.label}
                  </OSSButton>
                ) : (
                  <OSSButton
                    to={item.to ?? ""}
                    className="text-primary border border-primary px-4 py-2 hover:bg-primary hover:text-white text-sm w-fit mt-2"
                  >
                    {item.label}
                  </OSSButton>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Code2, GitPullRequest, HandHeart, MessageCircle, Users } from "lucide-react";
import type React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { IconCard } from "@/components/primitives/Card";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";
import SectionHeading from "@/components/primitives/SectionHeading";
import PageHeader from "@/components/shared/PageHeader";
import { DISCORD_URL, WHATSAPP_URL } from "@/data/community";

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
    href: DISCORD_URL,
    label: "Join Discord",
  },
  {
    Icon: FaWhatsapp,
    title: "Join the WhatsApp Community",
    description:
      "Stay connected on WhatsApp - get announcements, share opportunities, and chat with members across Africa.",
    href: WHATSAPP_URL,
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
    href: DISCORD_URL,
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
        title={
          <>
            Our{" "}
            <Highlight>Community</Highlight>
          </>
        }
      />

      {/* Get Involved */}
      <section id="get-involved" className="section scroll-mt-20">
        <Container>
          <SectionHeading
            title={<>Get <Highlight>Involved</Highlight></>}
            description="There are many ways to be part of OSSAfrica. Find the one that fits you."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {WAYS_TO_JOIN.map(({ Icon, title, description, label, ...link }) => (
              <IconCard
                key={title}
                Icon={Icon}
                title={title}
                description={description}
              >
                {link.href ? (
                  <OSSButton href={link.href} variant="outline" size="small">
                    {label}
                  </OSSButton>
                ) : (
                  <OSSButton to={link.to ?? ""} variant="outline" size="small">
                    {label}
                  </OSSButton>
                )}
              </IconCard>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

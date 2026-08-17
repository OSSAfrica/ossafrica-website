import { GitBranch, LockKeyhole, Users } from "lucide-react";
import Container from "@/components/primitives/Container";

const VALUES = [
  {
    Icon: GitBranch,
    title: "Open by Default",
    description:
      "Transparency and open collaboration are core to how we build trust, share knowledge, and grow sustainable open source projects.",
  },
  {
    Icon: LockKeyhole,
    title: "Secure by Design",
    description:
      "Security is foundational. We encourage responsible practices, privacy awareness, and proactive risk mitigation.",
  },
  {
    Icon: Users,
    title: "Community First",
    description:
      "We prioritize people over projects, fostering an inclusive, respectful, and welcoming environment for all contributors.",
  },
];

export default function OurValues() {
  return (
    <section className="bg-secondary py-16 md:py-24 text-white md:px-6 lg:px-12">
      <Container>
        <h2
          className="font-ibm-plex-mono text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-4">
          Our{" "}
          <span className="bg-footer-ossafrica text-secondary px-3 py-1 inline-block mt-2">
						Values
					</span>
        </h2>
        <p className="font-inter text-lg opacity-80 mb-12 max-w-xl">
          These values shape how OSSAfrica collaborates, builds open
          technologies, and promotes secure software practices across Africa.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VALUES.map(({ Icon, title, description }) => (
            <div
              key={title}
              className="bg-white p-8 flex flex-col gap-6 relative overflow-hidden group"
            >
              <Icon
                className="size-24 text-primary/10 absolute top-4 right-2 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"/>
              <div
                className="p-2 border-primary border inline-block bg-primary/10 w-fit relative z-10">
                <Icon className="text-primary size-6"/>
              </div>
              <div className="relative z-10">
                <h3
                  className="font-ibm-plex-mono font-semibold text-dirt-color text-lg md:text-xl mb-2">
                  {title}
                </h3>
                <p className="font-inter text-text-primary text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

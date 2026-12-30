import { createFileRoute } from "@tanstack/react-router";
import OSSAfricaLogo from "@/assets/images/ossafrica-logo.png";
import Container from "@/components/primitives/Container";
import CommunityArchitecture from "@/routes/index/CommunityArchitecture";
import Events from "@/routes/index/Events";
import HeroSection from "@/routes/index/HeroSection";
import PartnersCollaborators from "@/routes/index/PartnersCollaborators";
import Projects from "@/routes/index/Projects";
import VideoRevealSection from "@/routes/index/VideoRevealSection";
import WhatWeAre from "@/routes/index/WhatWeAre";

export const Route = createFileRoute("/")({
  component: Homepage,
});

function Homepage() {
  return (
    <>
      <div className="bg-background relative z-10">
        <div className="relative overflow-x-hidden">
          {/* Transparent Background Logo */}
          <div
            className="absolute inset-0 z-0 bg-size-[90%] md:bg-size-[50%] bg-top md:bg-right bg-no-repeat opacity-20 pointer-events-none"
            style={{ backgroundImage: `url(${OSSAfricaLogo})` }}
          />

          {/* Content */}
          <div className="relative z-10">
            <Container>
              <HeroSection/>
            </Container>
          </div>
        </div>
        <div className="relative">
          {/* Diagonal Background Decoration */}
          <div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-ring/15 blur-[120px] -rotate-12 rounded-full"/>
          </div>

          <PartnersCollaborators/>
          <Container>
            <WhatWeAre/>
          </Container>
        </div>
      </div>
      <VideoRevealSection/>
      <CommunityArchitecture/>
      <Projects/>
      <Events/>
    </>
  );
}

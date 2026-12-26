import { Outlet } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import DevelopmentBanner from "@/components/layout/DevelopmentBanner";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import SocialMetadata from "@/components/shared/SocialMetadata";
import Container from "@/components/primitives/Container";

export default function MainLayout() {
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Hide header when video section is intersecting (visible)
        setIsHeaderVisible(!entry.isIntersecting);
      },
      {
        threshold: 0.3, // Trigger when 30% of the video section is visible
      },
    );

    const videoSection = document.getElementById("video-reveal-section");
    if (videoSection) {
      observer.observe(videoSection);
    }

    return () => {
      if (videoSection) {
        observer.unobserve(videoSection);
      }
    };
  }, []);

  return (
    <div className="">
      <SocialMetadata/>
      <DevelopmentBanner/>
      <div
        className={`sticky top-0 z-50 pt-0 pb-0 border-b border-border/10 bg-background transition-transform duration-300 ease-in-out ${
          isHeaderVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <Container>
          <Header/>
        </Container>
      </div>
      <main>
        <Outlet/>
      </main>
      <Footer/>
    </div>
  );
}

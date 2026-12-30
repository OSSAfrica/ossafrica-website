import { Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import SocialMetadata from "@/components/shared/SocialMetadata";
import Container from "@/components/primitives/Container";

export default function MainLayout() {
  // The page on screen, not the one still loading.
  const pathname = useRouterState({
    select: (state) => state.resolvedLocation?.pathname,
  });
  // The page whose video section fills the screen, if any. Moving to another
  // page brings the header back.
  const [coveredPage, setCoveredPage] = useState<string | null>(null);
  const isHeaderVisible = coveredPage === null || coveredPage !== pathname;

  // Each page has its own sections, so look again after moving to another one.
  useEffect(() => {
    if (!pathname) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Hide header while the video section fills the screen. On phones it's
        // shorter than the screen, so the header stays.
        const fillsScreen =
          entry.isIntersecting &&
          entry.boundingClientRect.height >= window.innerHeight;
        setCoveredPage(fillsScreen ? pathname : null);
      },
      {
        // 30% of the video section is visible. 90% notices a rotated screen,
        // where the section changes height without leaving the view.
        threshold: [0.3, 0.9],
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
  }, [pathname]);

  return (
    <div className="">
      <SocialMetadata/>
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

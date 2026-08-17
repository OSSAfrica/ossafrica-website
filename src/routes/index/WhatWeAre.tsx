import { useEffect, useState } from "react";
import communityImage1 from "@/assets/community/images/image-1.jpg";
import communityImage2 from "@/assets/community/images/image-2.jpg";
import communityImage3 from "@/assets/community/images/image-3.jpg";

const accordionItems = [
  {
    title: "Pan-African Community",
    content:
      "Open Source & Security Africa (OSSAfrica) is a pan-African community of communities focused on advancing open-source collaboration and secure development practices across the continent.",
  },
  {
    title: "Our Mission",
    content:
      "We foster collaboration, education, and advocacy by connecting contributors, community leaders, and practitioners, enabling knowledge sharing and collective action around open source and security. Our aim is to empower people across Africa to participate meaningfully in the global open-source ecosystem while addressing real challenges within local contexts.",
  },
  {
    title: "Driving Impact",
    content:
      "Through community building, education and awareness, cross-community collaboration, and advocacy, OSSAfrica creates space for learning, contribution, and long-term impact across Africa.",
  },
];

export default function WhatWeAre() {
  const images = [communityImage1, communityImage2, communityImage3];

  const [activeItem, setActiveItem] = useState<number>(0);

  // const accordionItems = ... (moved outside)

  const ACCORDION_DURATION = 10000; // 12 seconds per item
  const prefersReducedMotion =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

  // Auto-advance accordion and images together
  // Auto-advance accordion and images together
  // biome-ignore lint/correctness/useExhaustiveDependencies: Timer should reset when activeItem changes
  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setActiveItem((prev) => (prev + 1) % accordionItems.length);
    }, ACCORDION_DURATION);
    return () => clearInterval(interval);
  }, [activeItem, prefersReducedMotion]);

  return (
    <section className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start py-12 md:py-20">
      <div className="lg:w-2/5 flex flex-col gap-8 lg:min-h-150 justify-center">
        <h2
          className="font-ibm-plex-mono text-4xl md:text-5xl text-dirt-color font-medium mb-2 text-balance">
          What is{" "}
          <span className="inline-block text-white bg-dirt-color px-2 py-0 mt-2">
						OSSAfrica?
					</span>
        </h2>

        <div className="flex flex-col">
          {accordionItems.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveItem(index)}
              className={`w-full text-left relative py-4 cursor-pointer group transition-opacity duration-300 border-b ${
                activeItem === index
                  ? "opacity-100 border-transparent"
                  : "opacity-60 hover:opacity-80 border-border"
              }`}
            >
              <h3
                className="font-ibm-plex-mono text-lg md:text-xl lg:text-2xl font-medium mb-3 flex items-center justify-between">
                {item.title}
              </h3>
              <div
                className={`font-inter text-base lg:text-lg text-muted-foreground overflow-hidden transition-all duration-500 ease-in-out ${
                  activeItem === index
                    ? "max-h-125 opacity-100 pb-4"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="leading-relaxed">{item.content}</p>
              </div>

              {/* Progress Bar for Active Item */}
              {activeItem === index && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-border overflow-hidden">
                  <div
                    className="h-full bg-dirt-color w-full origin-left animate-progress"
                    style={{ animationDuration: `${ACCORDION_DURATION}ms` }}
                  />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div
        className="w-full lg:w-3/5 relative lg:sticky lg:top-32 self-start shadow-2xl aspect-4/3 lg:aspect-auto lg:h-150">
        {/* Ghost image to maintain aspect ratio */}
        <img
          src={images[0]}
          alt="Spacer"
          className="w-full h-full invisible relative z-0 object-cover outline-none"
        />
        {images.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={`OSSAfrica Community ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover outline-none transition-opacity duration-1000 z-10 ${
              index === activeItem ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
